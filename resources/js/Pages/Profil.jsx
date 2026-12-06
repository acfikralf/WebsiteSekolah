import { Head } from "@inertiajs/react";
import MainLayout from "@/Layouts/MainLayout";
import {
    Eye,
    Target,
    CheckCircle,
    MapPin,
    Phone,
    Envelope,
    Calendar,
    StudentIcon,
    IdentificationCard,
    UserCircle,
    Flag,
    Rocket,
} from "@phosphor-icons/react";

export default function Profil({ profil = {} }) {
    // Memproses daftar Misi dan Tujuan
    const parseList = (value) => {
        return (value || "")
            .split(/\r?\n/)
            .map((item) => item.trim())
            .filter(Boolean);
    };

    // Memproses Timeline dan Program
    const parseItems = (value) => {
        return (value || "")
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => {
                const [nama, ...desc] = line.split("|");

                return {
                    nama: nama?.trim() || "",
                    deskripsi: desc.join("|").trim(),
                };
            })
            .filter((item) => item.nama || item.deskripsi);
    };

    const misiList = parseList(profil.misi);
    const tujuanList = parseList(profil.tujuan);

    const timelineList = parseItems(profil.timeline);
    const programList = parseItems(profil.program);

    const kepalaFotoUrl = profil.kepala_foto
        ? `/storage/${profil.kepala_foto}`
        : null;

    const dataSekolah = [
        { icon: IdentificationCard, label: "NPSN", value: profil.npsn },
        { icon: StudentIcon, label: "Status", value: profil.status },
        { icon: Calendar, label: "Tahun Berdiri", value: profil.tahun_berdiri },
        { icon: MapPin, label: "Alamat", value: profil.alamat },
        { icon: Phone, label: "Telepon / WA", value: profil.telepon },
        { icon: Envelope, label: "Email", value: profil.email },
    ].filter((item) => item.value);

    return (
        <MainLayout>
            <Head title="Profil" />
            {/* HERO - WARNA HIJAU LEBIH CERAH */}
            <section
                className="relative text-white overflow-hidden"
                style={{
                    background:
                        "linear-gradient(to bottom right, #059669, #047857)",
                }}
            >
                <div className="absolute -top-20 -right-20 w-72 h-72 border-[30px] border-white/10 rounded-full"></div>
                <div className="absolute -bottom-20 -left-20 w-72 h-72 border-[30px] border-white/10 rounded-full"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                    <div className="max-w-2xl">
                        <p className="inline-flex items-center gap-2 text-yellow-300 font-medium uppercase tracking-wider mb-4 bg-white/20 border border-white/30 rounded-full px-4 py-1.5 text-xs sm:text-sm backdrop-blur-sm">
                            <StudentIcon size={16} />
                            Profil Sekolah
                        </p>

                        <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-4 text-white">
                            Mengenal Lebih Dekat
                            <br />
                            <span className="text-yellow-300">
                                SMP Islam Watestanjung
                            </span>
                        </h1>
                    </div>
                </div>
            </section>

            {/* BODY */}
            <div className="bg-slate-50 dark:bg-slate-950">
                {/* SEJARAH */}
                {profil.sejarah && (
                    <section className="py-16 md:py-20">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white mb-6">
                                Sejarah Singkat
                            </h2>

                            <div className="w-24 h-1 bg-accent-500 mx-auto mb-8 rounded-full"></div>

                            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line text-justify md:text-center">
                                {profil.sejarah}
                            </p>
                        </div>
                    </section>
                )}
                {/* SAMBUTAN (DESKTOP & ANDROID BERBEDA) */}
                {profil.sambutan && (
                    <section className="py-12 sm:py-16 md:py-20 bg-white dark:bg-slate-900 islamic-pattern">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            {/* ====== TAMPILAN DESKTOP (SAMA SEPERTI BERANDA) ====== */}
                            <div className="hidden md:grid grid-cols-2 gap-12 items-center">
                                {/* Kiri: Foto */}
                                <div className="relative">
                                    <div className="absolute -inset-4 bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-800 dark:to-accent-800 rounded-3xl blur-2xl opacity-30"></div>
                                    {kepalaFotoUrl ? (
                                        <img
                                            src={kepalaFotoUrl}
                                            alt={
                                                profil.kepala_nama ||
                                                "Kepala Sekolah"
                                            }
                                            className="relative w-[75%] rounded-3xl shadow-xl object-cover aspect-[3/4]"
                                        />
                                    ) : (
                                        <div className="relative w-[75%] aspect-[3/4] bg-slate-200 dark:bg-slate-800 rounded-3xl flex items-center justify-center text-slate-400">
                                            <UserCircle
                                                className="w-24 h-24"
                                                weight="thin"
                                            />
                                        </div>
                                    )}
                                </div>

                                {/* Kanan: Teks */}
                                <div>
                                    <div className="mb-6 text-left">
                                        <p className="text-sm font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400 mb-1">
                                            Sambutan
                                        </p>
                                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                                            Kepala Sekolah
                                        </h2>
                                        <div className="w-16 h-1 bg-primary-600 dark:bg-accent-400 mt-4 rounded-full"></div>
                                    </div>

                                    <div className="prose prose-base prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-justify">
                                        <p className="whitespace-pre-line leading-relaxed">
                                            {profil.sambutan}
                                        </p>
                                    </div>

                                    <div className="mt-6 text-left">
                                        <p className="font-display font-semibold text-lg text-slate-900 dark:text-white">
                                            {profil.kepala_nama}
                                        </p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">
                                            Kepala SMP Islam Watestanjung
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* ====== TAMPILAN ANDROID (SEPERTI YANG SEKARANG) ====== */}
                            <div className="flex md:hidden flex-col items-center max-w-4xl mx-auto">
                                {/* Judul */}
                                <div className="mb-6 text-center">
                                    <p className="text-[10px] font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400 mb-1">
                                        Sambutan
                                    </p>
                                    <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                                        Kepala Sekolah
                                    </h2>
                                    <div className="w-10 h-1 bg-primary-600 dark:bg-accent-400 mt-2 rounded-full mx-auto"></div>
                                </div>

                                {/* Foto & Nama */}
                                <div className="relative mb-8 flex flex-col items-center">
                                    <div className="relative w-48 mb-4">
                                        <div className="absolute -inset-2 bg-gradient-to-br from-primary-200 to-accent-200 dark:from-primary-800 dark:to-accent-800 rounded-xl blur-md opacity-30"></div>
                                        {kepalaFotoUrl ? (
                                            <img
                                                src={kepalaFotoUrl}
                                                alt={
                                                    profil.kepala_nama ||
                                                    "Kepala Sekolah"
                                                }
                                                className="relative w-full rounded-xl shadow-lg object-cover aspect-[3/4]"
                                            />
                                        ) : (
                                            <div className="relative w-full aspect-[3/4] bg-slate-200 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                                                <UserCircle
                                                    className="w-16 h-16"
                                                    weight="thin"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className="text-center">
                                        <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                                            {profil.kepala_nama}
                                        </p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            Kepala SMP Islam Watestanjung
                                        </p>
                                    </div>
                                </div>

                                {/* Teks Sambutan */}
                                <div className="prose prose-sm prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 text-justify w-full">
                                    <p className="whitespace-pre-line leading-relaxed text-sm">
                                        {profil.sambutan}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
                {/* TIMELINE */}
                {timelineList.length > 0 && (
                    <section className="py-16 md:py-20">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-12">
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                                    Timeline Perkembangan
                                </h2>

                                <div className="w-24 h-1 bg-accent-500 mx-auto mt-4 rounded-full"></div>
                            </div>

                            <div className="relative border-l-4 border-primary-200 dark:border-slate-700 ml-4 md:ml-0 md:pl-0">
                                {timelineList.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="mb-8 last:mb-0 ml-8 relative"
                                    >
                                        <span className="absolute -left-12 top-1 w-8 h-8 bg-primary-100 dark:bg-slate-800 border-4 border-white dark:border-slate-900 rounded-full flex items-center justify-center">
                                            <span className="w-2 h-2 bg-primary-600 dark:bg-accent-400 rounded-full"></span>
                                        </span>

                                        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                                            {item.nama && (
                                                <span className="inline-block px-3 py-1 bg-primary-600 text-white text-sm font-bold rounded-full mb-3">
                                                    {item.nama}
                                                </span>
                                            )}

                                            {item.deskripsi && (
                                                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                                                    {item.deskripsi}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
                {/* VISI MISI TUJUAN */}
                <section className="py-16 md:py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10 sm:mb-12">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                                Visi, Misi & Tujuan
                            </h2>

                            <div className="w-24 h-1 bg-accent-500 mx-auto mt-4 rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
                            {/* VISI */}
                            <div className="h-full bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <div className="flex items-center gap-3 mb-4">
                                    <Eye
                                        size={26}
                                        className="text-primary-600 dark:text-accent-400 shrink-0"
                                    />

                                    <h3 className="text-lg sm:text-xl font-display font-semibold text-slate-900 dark:text-white">
                                        Visi
                                    </h3>
                                </div>

                                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {profil.visi || "Belum ada data visi."}
                                </p>
                            </div>

                            {/* MISI */}
                            <div className="h-full bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <div className="flex items-center gap-3 mb-4">
                                    <Target
                                        size={26}
                                        className="text-primary-600 dark:text-accent-400 shrink-0"
                                    />

                                    <h3 className="text-lg sm:text-xl font-display font-semibold text-slate-900 dark:text-white">
                                        Misi
                                    </h3>
                                </div>

                                <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                                    {misiList.map((misi, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2.5"
                                        >
                                            <CheckCircle
                                                size={17}
                                                className="mt-1 text-primary-500 shrink-0"
                                            />

                                            <span className="text-sm leading-relaxed min-w-0 break-words">
                                                {misi}
                                            </span>
                                        </li>
                                    ))}

                                    {misiList.length === 0 && (
                                        <li className="text-sm text-slate-500">
                                            Belum ada data misi.
                                        </li>
                                    )}
                                </ul>
                            </div>

                            {/* TUJUAN */}
                            <div className="h-full bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
                                <div className="flex items-center gap-3 mb-4">
                                    <Flag
                                        size={26}
                                        className="text-primary-600 dark:text-accent-400 shrink-0"
                                    />

                                    <h3 className="text-lg sm:text-xl font-display font-semibold text-slate-900 dark:text-white">
                                        Tujuan
                                    </h3>
                                </div>

                                <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                                    {tujuanList.map((tujuan, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2.5"
                                        >
                                            <CheckCircle
                                                size={17}
                                                className="mt-1 text-primary-500 shrink-0"
                                            />

                                            <span className="text-sm leading-relaxed min-w-0 break-words">
                                                {tujuan}
                                            </span>
                                        </li>
                                    ))}

                                    {tujuanList.length === 0 && (
                                        <li className="text-sm text-slate-500">
                                            Belum ada data tujuan.
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
                {/* PROGRAM UNGGULAN */}
                {programList.length > 0 && (
                    <section className="py-16 md:py-24 bg-white dark:bg-slate-900 overflow-hidden relative">
                        {/* Ornamen Background Halus */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-primary-50 dark:bg-primary-900/10 blur-3xl rounded-full pointer-events-none opacity-50"></div>

                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                            {/* Header Section */}
                            <div className="text-center mb-12 md:mb-16">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                                    Program Unggulan
                                </h2>
                                <div className="w-16 sm:w-24 h-1.5 bg-accent-500 mx-auto mt-4 rounded-full"></div>
                                <p className="mt-4 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                                    Berbagai program dirancang untuk
                                    mengembangkan potensi akademik dan karakter
                                    siswa.
                                </p>
                            </div>

                            {/* Grid Cards */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 items-stretch">
                                {programList.map((prog, idx) => (
                                    <div
                                        key={idx}
                                        className="group relative h-full min-w-0 bg-white dark:bg-slate-800/50 p-5 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden"
                                    >
                                        {/* Aksen Garis Atas (Hover) */}
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                        {/* Icon */}
                                        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-primary-50 dark:bg-slate-700 text-primary-600 dark:text-accent-400 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white dark:group-hover:bg-accent-500 dark:group-hover:text-slate-900 transition-all duration-300 shadow-sm shrink-0">
                                            <Rocket
                                                className="w-5 h-5 sm:w-7 sm:h-7"
                                                weight="duotone"
                                            />
                                        </div>

                                        {/* Text Content */}
                                        <div className="flex flex-col flex-grow">
                                            {prog.nama && (
                                                <h3 className="font-display font-bold text-sm sm:text-lg text-slate-900 dark:text-white mb-2 leading-snug break-words group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors">
                                                    {prog.nama}
                                                </h3>
                                            )}

                                            {prog.deskripsi && (
                                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed break-words mt-auto">
                                                    {prog.deskripsi}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
                F{/* INFORMASI KONTAK (GRID 3 KOLOM) */}
                {dataSekolah.length > 0 && (
                    <section className="py-12 sm:py-16 md:py-20">
                        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-8 sm:mb-12">
                                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                                    Informasi Kontak
                                </h2>

                                <div className="w-12 sm:w-24 h-1 bg-accent-500 mx-auto mt-3 sm:mt-4 rounded-full"></div>
                            </div>

                            {/* Grid 3 kolom untuk semua ukuran layar */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-4">
                                {dataSekolah.map((item, idx) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={idx}
                                            className="flex flex-col items-start p-2 sm:p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 min-w-0"
                                        >
                                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary-100 dark:bg-slate-800 text-primary-600 dark:text-accent-400 flex items-center justify-center shrink-0 mb-2">
                                                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                                            </div>

                                            <div className="min-w-0 w-full">
                                                <p className="text-[9px] sm:text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-1">
                                                    {item.label}
                                                </p>

                                                {/* Inline style memastikan teks panjang turun baris */}
                                                <p
                                                    className="text-[11px] sm:text-sm text-slate-900 dark:text-white font-medium"
                                                    style={{
                                                        wordBreak: "break-word",
                                                        overflowWrap:
                                                            "anywhere",
                                                        whiteSpace: "normal",
                                                        lineHeight: "1.4",
                                                    }}
                                                >
                                                    {item.value}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </MainLayout>
    );
}
