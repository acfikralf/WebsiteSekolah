#!/bin/bash
# =====================================================================
# Deploy WebsiteSekolah (Laravel 12) ke Rumahweb shared hosting.
# Dijalankan via SSH di server, atau dipanggil GitHub Actions
# (.github/workflows/deploy.yml).
#
# Pola: sama seperti AGRINDO (terbukti 2 Des 2026) — backup DB dulu,
# composer install --no-scripts, symlink storage via ln -s (BUKAN
# artisan storage:link), cache, migrasi, chmod aset, smoke test.
# Berhenti pada error pertama (set -euo pipefail).
#
# ---------------------------------------------------------------------
# MODE PENGIRIMAN KODE (DEPLOY_MODE, default: rsync)
# ---------------------------------------------------------------------
#   rsync (DIREKOMENDASIKAN — dan saat ini WAJIB; nama mode tetap
#     "rsync" walau sinkronisasi staging -> APP_DIR di server memakai
#     tar (bukan rsync), karena rsync tidak terpasang di server ini
#     — dicek 3 Des 2026):
#     Kode SUDAH di-upload ke ~/deploy-staging oleh CI (workflow
#     deploy.yml) atau skrip upload manual (upload.sh), dari working
#     copy lokal yang SUDAH berisi perbaikan #1 (tutup registrasi +
#     kolom is_admin) dan #3 (alias route dashboard).
#     deploy.sh menyinkronkan staging -> APP_DIR.
#
#     Mode default CI/manual. Perbaikan #1/#3 kini SUDAH ada di branch
#     production repo upstream — tapi rsync tetap dipakai karena
#     deploy.sh dijalankan dari staging hasil upload, bukan dari
#     clone git di server.
#
#   git (alternatif — JANGAN dipakai sebelum branch production terisi):
#     deploy.sh menjalankan `git pull --ff-only` dari origin.
#     Hanya bisa dipakai bila perbaikan #1/#3 sudah ter-push ke repo
#     yang di-pull (branch production acfikralf/WebsiteSekolah, atau PR
#     yang sudah di-merge ke production). Selama perbaikan hanya ada di working
#     copy lokal, git pull akan GAGAL (working tree kotor) atau
#     menimpa perbaikan. Bila mode ini dipilih, APP_DIR harus sudah
#     berupa clone git dari repo yang berisi perbaikan.
#
# ---------------------------------------------------------------------
# PRASYARAT SERVER
#   PHP 8.4 (ea-php84), composer di ~/bin/composer, mysqldump,
#   curl. TIDAK ada Node di server — aset Vite di-build di
#   CI/lokal lalu di-upload ke public/build (lihat deploy.yml).
#   rsync TIDAK ada di server ini (dicek 3 Des 2026) — sinkronisasi
#   staging -> APP_DIR memakai tar (tanpa --delete). File yang
#   dihapus di upstream tidak ikut terhapus di APP_DIR; bila perlu
#   bersih total, hapus APP_DIR manual (kecuali .env + storage)
#   lalu deploy ulang.
#   File .env produksi SUDAH terisi di APP_DIR (lihat
#   .env.production.example). APP_KEY harus sudah di-generate.
#
# ---------------------------------------------------------------------
# route:cache SENGAJA TIDAK DIJALANKAN.
#   routes/web.php mayoritas closure (Route::get('/', function () {...}))
#   dan `artisan route:cache` gagal dengan:
#   "Unable to prepare route ... for serialization. Uses Closure."
#   Hanya config:cache + view:cache yang dipakai.
# =====================================================================
set -euo pipefail

SITE_URL="${SITE_URL:-https://smpislamwatestanjung.sch.id}"
APP_DIR="${APP_DIR:-$(cd "$(dirname "$0")" && pwd)}"
STAGING_DIR="${STAGING_DIR:-$HOME/deploy-staging}"

# Fail-fast: bila deploy.sh dijalankan dari staging tanpa APP_DIR eksplisit,
# APP_DIR == STAGING_DIR dan rsync menjadi self-sync no-op + public_html
# menunjuk ke staging (dihapus upload berikutnya).
if [ "$APP_DIR" = "$STAGING_DIR" ]; then
  echo "ERROR: APP_DIR sama dengan STAGING_DIR ($APP_DIR) — set APP_DIR eksplisit." >&2
  exit 1
fi
BACKUP_DIR="${BACKUP_DIR:-$HOME/backups}"
DEPLOY_MODE="${DEPLOY_MODE:-rsync}"
PHP_BIN="${PHP_BIN:-ea-php84}"
COMPOSER_BIN="${COMPOSER_BIN:-$HOME/bin/composer}"

# --- Resolver tool (fallback bila nama khas Rumahweb tidak ada) -------
if ! command -v "$PHP_BIN" >/dev/null 2>&1; then PHP_BIN=php; fi
if [ ! -x "$COMPOSER_BIN" ]; then COMPOSER_BIN=composer; fi
for tool in "$PHP_BIN" "$COMPOSER_BIN" mysqldump curl; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "ERROR: tool tidak ditemukan di server: $tool" >&2
    exit 1
  fi
done
if [ "$DEPLOY_MODE" = "git" ] && ! command -v git >/dev/null 2>&1; then
  echo "ERROR: git tidak ditemukan di server (dibutuhkan mode git)." >&2
  exit 1
fi

mkdir -p "$APP_DIR"
cd "$APP_DIR"

# --- .env wajib ada; kredensial DB dibaca dari sini, bukan dari skrip --
if [ ! -f .env ]; then
  echo "ERROR: .env belum ada di $APP_DIR (kondisi first-run)." >&2
  echo "Salin .env.production.example -> .env dan isi semua nilai" >&2
  echo "(DB MySQL, APP_KEY, SMTP), lalu jalankan deploy lagi." >&2
  exit 1
fi
env_val() { grep -E "^$1=" .env | cut -d= -f2- | sed -e 's/^"//' -e 's/"$//' -e "s/^'//" -e "s/'$//"; }
if [ -z "$(env_val APP_KEY)" ]; then
  echo "ERROR: APP_KEY kosong di .env — jalankan 'ea-php84 artisan key:generate' dulu." >&2
  exit 1
fi

echo "== 1. Backup database (sebelum migrasi) =="
# Backup dulu supaya migrasi yang merusak data masih bisa di-rollback.
# Kredensial dilewatkan lewat file my.cnf sementara mode 600, bukan argv.
mkdir -p "$BACKUP_DIR"
DB_CNF="$(mktemp)"
chmod 600 "$DB_CNF"
# Pastikan file kredensial sementara selalu terhapus, termasuk bila
# mysqldump gagal dan set -e menghentikan skrip di tengah jalan.
trap 'rm -f "$DB_CNF"' EXIT
printf '[client]\nhost=%s\nport=%s\nuser=%s\npassword=%s\n' \
  "$(env_val DB_HOST)" "$(env_val DB_PORT)" "$(env_val DB_USERNAME)" "$(env_val DB_PASSWORD)" > "$DB_CNF"
BACKUP_FILE="$BACKUP_DIR/watestanjung-$(date +%Y%m%d-%H%M%S).sql.gz"
mysqldump --defaults-extra-file="$DB_CNF" --single-transaction --routines "$(env_val DB_DATABASE)" | gzip > "$BACKUP_FILE"
rm -f "$DB_CNF"
trap - EXIT
echo "   Backup tersimpan: $BACKUP_FILE"
# Retensi: simpan 7 backup terbaru, hapus yang lebih lama.
ls -t "$BACKUP_DIR"/watestanjung-*.sql.gz 2>/dev/null | tail -n +8 | xargs -r rm -f

echo "== 2. Kode (mode: $DEPLOY_MODE) =="
if [ "$DEPLOY_MODE" = "git" ]; then
  if [ ! -d .git ]; then
    echo "ERROR: $APP_DIR bukan repo git — clone dulu dari repo yang SUDAH berisi perbaikan #1/#3." >&2
    echo "Contoh: git clone https://github.com/FajarMelfiano/WebsiteSekolah.git $APP_DIR" >&2
    exit 1
  fi
  if [ -n "$(git status --porcelain)" ]; then
    echo "ERROR: working tree kotor — ada perubahan lokal yang belum di-commit." >&2
    echo "git pull --ff-only akan menolak / berisiko menimpa perbaikan. Commit dulu," >&2
    echo "atau pakai DEPLOY_MODE=rsync." >&2
    exit 1
  fi
  git pull --ff-only
elif [ "$DEPLOY_MODE" = "rsync" ]; then
  if [ ! -f "$STAGING_DIR/composer.json" ]; then
    echo "ERROR: staging tidak ditemukan / tidak berisi kode: $STAGING_DIR" >&2
    echo "Upload dulu via CI (deploy.yml) atau upload.sh, lalu jalankan deploy lagi." >&2
    exit 1
  fi
  # Sinkronisasi staging -> APP_DIR dengan tar (rsync tidak ada di
  # server ini — dicek 3 Des 2026).
  # Dikecualikan: storage/ (dipertahankan di server; media seed
  # ditangani terpisah di bawah), public/build/ (di-upload via scp
  # sebelum deploy.sh jalan), bootstrap/cache/ (dibangun ulang).
  # .env tidak ada di staging; .env APP_DIR dipertahankan.
  # Catatan: tanpa --delete — file yang dihapus di upstream TIDAK
  # ikut terhapus di APP_DIR. First deploy tidak berpengaruh
  # (APP_DIR kosong). Bila suatu saat perlu bersih total, hapus
  # APP_DIR manual kecuali .env + storage, lalu deploy ulang.
  (cd "$STAGING_DIR" && tar --exclude=./storage --exclude=./public/build --exclude=./bootstrap/cache -cf - .) | (cd "$APP_DIR" && tar -xf -)
  # Media seed (storage/app/public) ikut dari staging TANPA --delete:
  # file seed yang belum ada ditambahkan, upload pengguna di server
  # tidak pernah dihapus.
  if [ -d "$STAGING_DIR/storage/app/public" ]; then
    mkdir -p "$APP_DIR/storage/app/public"
    (cd "$STAGING_DIR/storage/app/public" && tar -cf - .) | (cd "$APP_DIR/storage/app/public" && tar -xf -)
  fi
else
  echo "ERROR: DEPLOY_MODE tidak dikenal: $DEPLOY_MODE (pilihan: rsync | git)." >&2
  exit 1
fi

echo "== 2b. Direktori runtime Laravel =="
# bootstrap/cache + storage/framework/* + storage/logs TIDAK ikut
# ter-upload (di-exclude dari tarball CI) dan tidak dibuat otomatis
# oleh composer install — padahal artisan butuh semuanya ada dan
# writable (PackageManifest, session/cache/view, log). Tanpa ini
# `artisan migrate` gagal: "bootstrap/cache directory must be
# present and writable".
mkdir -p bootstrap/cache storage/framework/cache storage/framework/sessions storage/framework/views storage/logs

echo "== 3. Dependensi PHP =="
# --no-scripts: package:discover butuh proc_open yang dimatikan server
# (disable_functions). Hanya framework + tinker yang terinstal, jadi
# discovery tidak dibutuhkan; autoload tetap di-generate.
"$PHP_BIN" "$COMPOSER_BIN" install --no-dev --optimize-autoloader --no-scripts

echo "== 4. Migrasi (TANPA seed) =="
# JANGAN pakai --seed di sini: DatabaseSeeder memanggil UserSeeder yang
# membuat akun admin demo (perbaikan #1 membiarkan seeder itu apa adanya
# atas permintaan user — akun demo hanya muncul bila seeder dijalankan).
# Konten awal diisi terpisah, sekali saja, dengan:
#   ea-php84 artisan db:seed --class=WebsiteContentSeeder
"$PHP_BIN" artisan migrate --force

echo "== 5. Storage symlink =="
# artisan storage:link TIDAK bisa jalan di server (symlink() dimatikan PHP),
# jadi buat symlink langsung via shell. -n: jangan ikuti symlink lama;
# -f: timpa bila sudah ada; -s: buat symlink (bukan hardlink).
mkdir -p storage/app/public
ln -sfn ../storage/app/public public/storage

echo "== 6. Cache =="
# route:cache SENGAJA dilewati (closure di routes/web.php — lihat header).
"$PHP_BIN" artisan config:cache
"$PHP_BIN" artisan view:cache
# No-op bila QUEUE_CONNECTION=sync; memberi sinyal restart bila ada
# worker queue:work yang sedang jalan (mode database + cron).
"$PHP_BIN" artisan queue:restart || true

echo "== 7. Document root + hapus index.php default Rumahweb =="
# Domain utama -> docroot ~/public_html. Bila public_html masih direktori
# asli berisi index.php default, backup dulu lalu ganti dengan symlink.
if [ -L "$HOME/public_html" ]; then
  target="$(readlink "$HOME/public_html")"
  if [ "$target" != "$APP_DIR/public" ]; then
    rm "$HOME/public_html"
    ln -s "$APP_DIR/public" "$HOME/public_html"
    echo "   Symlink public_html diperbaiki -> $APP_DIR/public"
  else
    echo "   Symlink public_html sudah benar."
  fi
elif [ -d "$HOME/public_html" ]; then
  bak="$HOME/public_html.bak-$(date +%Y%m%d-%H%M%S)"
  mv "$HOME/public_html" "$bak"
  ln -s "$APP_DIR/public" "$HOME/public_html"
  echo "   public_html lama dibackup ke $bak (berisi index.php default Rumahweb)."
elif [ -e "$HOME/public_html" ]; then
  bak="$HOME/public_html.bak-$(date +%Y%m%d-%H%M%S)"
  mv "$HOME/public_html" "$bak"
  ln -s "$APP_DIR/public" "$HOME/public_html"
  echo "   public_html (file) dipindah ke $bak, diganti symlink."
else
  ln -s "$APP_DIR/public" "$HOME/public_html"
  echo "   Symlink public_html dibuat -> $APP_DIR/public"
fi
# Pengaman: bila di dalam public/ aplikasi masih ada index.php default
# Rumahweb (seharusnya tidak), hapus — file index.php Laravel tidak
# mengandung kata "Rumahweb" jadi grep ini aman.
if [ -f "$APP_DIR/public/index.php" ] && grep -q "Rumahweb" "$APP_DIR/public/index.php"; then
  rm -f "$APP_DIR/public/index.php"
  echo "   index.php default Rumahweb di public/ dihapus."
fi

echo "== 8. Izin file =="
[ -f .env ] && chmod 600 .env
# Pelajaran AGRINDO: public/build hasil scp berizin 770 -> aset 404.
[ -d public/build ] && chmod -R a+rX public/build
chmod -R a+rX storage/app/public
# config hasil cache berisi secret — batasi seperti AGRINDO.
[ -f bootstrap/cache/config.php ] && chmod 640 bootstrap/cache/config.php || true

echo "== 9. Smoke test ($SITE_URL) =="
# Curl ke URL publik (melewati LiteSpeed + vhost yang benar). JANGAN curl
# ke 127.0.0.1 — vhost LiteSpeed terikat IP server dan 127.0.0.1
# mengembalikan halaman default cPanel (pelajaran AGRINDO).
fail=0
for path in / /profil /berita /agenda /guru /prestasi; do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$SITE_URL$path" || true)
  echo "   $path -> $code"
  [ "$code" = "200" ] || fail=1
done
CSS=$(curl -s --max-time 30 "$SITE_URL/" | grep -o '/build/assets/[^"]*\.css' | head -n 1 || true)
echo "   css asset: ${CSS:-<tidak ditemukan di HTML homepage>}"
if [ -z "$CSS" ]; then
  fail=1
else
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$SITE_URL$CSS" || true)
  echo "   $CSS -> $code"
  [ "$code" = "200" ] || fail=1
fi
if [ "$fail" -ne 0 ]; then
  echo "ERROR: smoke test GAGAL — ada halaman/aset bukan HTTP 200 (lihat di atas)." >&2
  echo "Cek storage/logs/laravel.log di server; backup DB terakhir: $BACKUP_FILE" >&2
  exit 1
fi
echo "   Smoke test OK"

# --- Pengingat (tidak menggagalkan deploy) -----------------------------
if [ "$(env_val QUEUE_CONNECTION)" = "database" ]; then
  if ! crontab -l 2>/dev/null | grep -q "queue:work"; then
    echo "PERINGATAN: QUEUE_CONNECTION=database tapi cron queue:work belum terpasang."
    echo "  Email undangan/reset password akan menumpuk di tabel jobs tanpa worker."
    echo "  Pasang: * * * * * cd $APP_DIR && ea-php84 artisan queue:work --stop-when-empty --max-time=50 >> \$HOME/logs/queue.log 2>&1"
    echo "  (Dengan QUEUE_CONNECTION=sync, peringatan ini tidak berlaku.)"
  fi
fi

echo "== Deploy selesai =="
