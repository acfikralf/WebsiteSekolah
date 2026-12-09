
<?php

use App\Http\Controllers\Admin\BeritaController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\ConfirmablePasswordController;
use App\Http\Controllers\Auth\EmailVerificationNotificationController;
use App\Http\Controllers\Auth\EmailVerificationPromptController;
use App\Http\Controllers\Auth\NewPasswordController;
use App\Http\Controllers\Auth\PasswordController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\VerifyEmailController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\AgendaController;
use App\Http\Controllers\Admin\EkstrakurikulerController;
use App\Http\Controllers\Admin\GaleriController;
use App\Http\Controllers\Admin\GuruController;
use App\Http\Controllers\Admin\PrestasiController;
use App\Http\Controllers\Admin\PollingController;
use App\Http\Controllers\Admin\InvitationController;
use App\Http\Controllers\Admin\FasilitasController as AdminFasilitasController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\MadingController as AdminMadingController;


Route::middleware('guest')->group(function () {

    // Login
    Route::get('/login', [AuthenticatedSessionController::class, 'create'])
        ->name('login');

    Route::post('/login', [AuthenticatedSessionController::class, 'store'])
        ->name('login.store');

    // Registrasi publik DITUTUP (2 Des 2026, item #1):
    // pembuatan akun hanya lewat undangan admin (InvitationController).
    // RegisteredUserController dibiarkan sebagai kode mati, jangan diaktifkan lagi.

    // Forgot Password
    Route::get('/forgot-password', [PasswordResetLinkController::class, 'create'])
        ->name('password.request');

    Route::post('/forgot-password', [PasswordResetLinkController::class, 'store'])
        ->name('password.email');

    // Reset Password
    Route::get('/reset-password/{token}', [NewPasswordController::class, 'create'])
        ->name('password.reset');

    Route::post('/reset-password', [NewPasswordController::class, 'store'])
        ->name('password.store');
});


Route::middleware('auth')->group(function () {

    //Logout

    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
        ->name('logout');


    //Admin Dadhboard

    Route::get('/admin', [SettingController::class, 'index'])->middleware('admin')->name('admin.dashboard');


    //Admin

    Route::get('/admin/settings', [SettingController::class, 'index'])
        ->middleware('admin')
        ->name('admin.settings');

    Route::put('/admin/settings', [SettingController::class, 'update'])
        ->middleware('admin')
        ->name('admin.settings.update');

    //Statistik
    Route::put('/admin/statistik', [SettingController::class, 'updateStatistik'])->middleware('admin')->name('admin.statistik.update');

    //Ekstra
    Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
        Route::post('ekstrakurikuler', [EkstrakurikulerController::class, 'store'])->name('ekstrakurikuler.store');
        Route::put('ekstrakurikuler/{ekstrakurikuler}', [EkstrakurikulerController::class, 'update'])->name('ekstrakurikuler.update');
        Route::delete('ekstrakurikuler/{ekstrakurikuler}', [EkstrakurikulerController::class, 'destroy'])->name('ekstrakurikuler.destroy');
    });

    //Berita

    Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
        Route::post('berita', [BeritaController::class, 'store'])->name('berita.store');
        Route::post('berita/{berita}', [BeritaController::class, 'update'])->name('berita.update'); // pakai POST + _method=PUT untuk file upload
        Route::delete('berita/{berita}', [BeritaController::class, 'destroy'])->name('berita.destroy');
    });

    //Profile

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    //Agenda 
    Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
        Route::post('agenda', [AgendaController::class, 'store'])->name('agenda.store');
        Route::put('agenda/{agenda}', [AgendaController::class, 'update'])->name('agenda.update'); // pakai POST + _method=PUT untuk file upload
        Route::delete('agenda/{agenda}', [AgendaController::class, 'destroy'])->name('agenda.destroy');
    });

    // Prestasi
    Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
        Route::post('prestasi', [PrestasiController::class, 'store'])->name('prestasi.store');
        Route::post('prestasi/{prestasi}', [PrestasiController::class, 'update'])->name('prestasi.update'); // pakai POST + _method=PUT untuk file upload
        Route::delete('prestasi/{prestasi}', [PrestasiController::class, 'destroy'])->name('prestasi.destroy');
    });

    //Guru
    Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
        Route::post('guru', [GuruController::class, 'store'])->name('guru.store');
        Route::post('guru/{guru}', [GuruController::class, 'update'])->name('guru.update'); // pakai POST + _method=PUT untuk file upload
        Route::delete('guru/{guru}', [GuruController::class, 'destroy'])->name('guru.destroy');
    });

    //Galeri
    Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
        Route::post('galeri', [GaleriController::class, 'store'])->name('galeri.store');
        Route::post('galeri/{galeri}', [GaleriController::class, 'update'])->name('galeri.update'); // pakai POST + _method=PUT untuk file upload
        Route::delete('galeri/{galeri}', [GaleriController::class, 'destroy'])->name('galeri.destroy');
    });

    //Polling 
    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/admin/polling', [PollingController::class, 'index'])->name('admin.polling.index');
        Route::post('/admin/polling', [PollingController::class, 'store'])->name('admin.polling.store');
        Route::post('/admin/polling/{polling}/reset', [PollingController::class, 'reset'])->name('admin.polling.reset');
        Route::delete('/admin/polling/{polling}', [PollingController::class, 'destroy'])->name('admin.polling.destroy');
    });


    // Invitation
    Route::prefix('admin')
        ->name('admin.')
        ->middleware(['auth', 'admin'])
        ->group(function () {

            // Kirim invitation
            Route::post(
                '/invitations/send',
                [InvitationController::class, 'send']
            )->name('invitations.send');

            // Kirim ulang invitation
            Route::post(
                '/invitations/{invitation}/resend',
                [InvitationController::class, 'resend']
            )->name('invitations.resend');

            // Hapus invitation
            Route::delete(
                '/invitations/{invitation}',
                [InvitationController::class, 'destroy']
            )->name('invitations.destroy');
        });

    //Public Invitation
    // Klik link dari email
  

    Route::get('/confirm-password', [ConfirmablePasswordController::class, 'show'])
        ->name('password.confirm');

    Route::post('/confirm-password', [ConfirmablePasswordController::class, 'store']);


    //Password Update

    Route::put('/password', [PasswordController::class, 'update'])
        ->name('password.update');


    //Email Verifikasi

    Route::get('/verify-email', EmailVerificationPromptController::class)
        ->name('verification.notice');

    Route::get('/verify-email/{id}/{hash}', VerifyEmailController::class)
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');

    Route::post('/email/verification-notification', [EmailVerificationNotificationController::class, 'store'])
        ->middleware('throttle:6,1')
        ->name('verification.send');

    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/admin/mading', [AdminMadingController::class, 'index'])->name('admin.mading.index');
        Route::post('/admin/mading/{mading}/approve', [AdminMadingController::class, 'approve'])->name('admin.mading.approve');
        Route::delete('/admin/mading/{mading}', [AdminMadingController::class, 'destroy'])->name('admin.mading.destroy');
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/admin/fasilitas', [AdminFasilitasController::class, 'index'])->name('admin.fasilitas.index');
    Route::post('/admin/fasilitas', [AdminFasilitasController::class, 'store'])->name('admin.fasilitas.store');
    Route::post('/admin/fasilitas/{fasilitas}', [AdminFasilitasController::class, 'update'])->name('admin.fasilitas.update');
    Route::delete('/admin/fasilitas/{fasilitas}', [AdminFasilitasController::class, 'destroy'])->name('admin.fasilitas.destroy');
    Route::delete('/admin/fasilitas/gambar/{gambar}', [AdminFasilitasController::class, 'destroyGambar'])->name('admin.fasilitas.gambar.destroy');
});