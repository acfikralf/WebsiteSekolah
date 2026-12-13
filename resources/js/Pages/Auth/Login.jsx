import { useState, useEffect } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const [showForgot, setShowForgot] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [toast, setToast] = useState(null);

    // ==== Dark mode init ====
    useEffect(() => {
        const saved = localStorage.getItem('theme');
        if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setDarkMode(true);
            document.documentElement.classList.add('dark');
        } else {
            setDarkMode(false);
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const toggleDark = () => {
        setDarkMode((prev) => {
            const next = !prev;
            document.documentElement.classList.toggle('dark', next);
            localStorage.setItem('theme', next ? 'dark' : 'light');
            return next;
        });
    };

    // ==== Toast helper ====
    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    // ==== Login form ====
    const loginForm = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submitLogin = (e) => {
        e.preventDefault();
        loginForm.post(route('login'), {
            onSuccess: () => {
                showToast('Login berhasil! Mengalihkan ke dashboard...', 'success');
            },
        });
    };

    // ==== Forgot form ====
    const forgotForm = useForm({
        email: '',
    });

    const submitForgot = (e) => {
        e.preventDefault();
        forgotForm.post(route('password.email'), {
            onSuccess: () => {
                showToast('Tautan reset telah dikirim ke email Anda.', 'success');
                forgotForm.reset();
            },
        });
    };

    // ==== Status flash dari Laravel ====
    useEffect(() => {
        if (status) {
            showToast(status, 'success');
        }
    }, [status]);

    const toastColors = {
        success: 'bg-primary-600 text-white',
        error: 'bg-red-600 text-white',
        info: 'bg-slate-800 text-white',
    };
    const toastIcons = {
        success: 'ph-check-circle',
        error: 'ph-x-circle',
        info: 'ph-info',
    };

    return (
        <>
            <Head title={showForgot ? 'Lupa Password' : 'Login Admin'} />

            {/* Dark mode toggle (floating) */}
            <button
                onClick={toggleDark}
                className="fixed top-3 right-3 sm:top-4 sm:right-4 z-50 p-2 sm:p-2.5 rounded-full bg-white/20 lg:bg-white dark:bg-slate-800 text-white lg:text-slate-700 dark:text-slate-200 shadow-lg hover:shadow-xl transition-all hover:scale-105 backdrop-blur-md lg:backdrop-blur-none"
                aria-label="Toggle dark mode"
            >
                <i className={`ph ${darkMode ? 'ph-sun' : 'ph-moon'} text-lg sm:text-xl`}></i>
            </button>

            {/* ============================== */}
            {/* LOGIN PAGE                     */}
            {/* ============================== */}
            {!showForgot && (
                <div id="page-login" className="min-h-screen flex flex-col lg:flex-row bg-white dark:bg-slate-950">
                    {/* Left panel / Top panel (Mobile) */}
                    <div className="w-full lg:w-1/2 relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden pt-12 pb-16 sm:pt-14 sm:pb-20 lg:py-0 flex-shrink-0 lg:flex lg:flex-col lg:justify-center">
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

                        <div className="relative z-10 px-5 sm:px-10 lg:p-12 xl:p-16 w-full max-w-2xl mx-auto lg:max-w-none flex flex-col h-full lg:h-auto lg:flex-1 lg:justify-between">
                            
                            {/* LOGO & NAMA SEKOLAH */}
                            <div className="flex items-center gap-3 lg:gap-2 mb-5 sm:mb-6 lg:mb-0 justify-start lg:justify-start">
                                <img
                                    src="/image/logo-sekolah.png"
                                    alt="Logo SMP Islam Watestanjung"
                                    className="w-12 h-12 object-contain shrink-0"
                                />
                                <div className="text-left">
                                    <p className="font-display font-bold text-base lg:text-lg">SMP Islam Watestanjung</p>
                                    <p className="text-xs text-white/70">Unggul dalam Prestasi, Berakhlak Mulia</p>
                                </div>
                            </div>

                            {/* TEXT WELCOME & FITUR (Mobile) */}
                            <div className="max-w-md mx-0 lg:mx-0 mt-2 lg:mt-0 lg:mb-0 lg:max-w-md text-left lg:text-left">
                                <h1 className="font-display font-bold text-3xl sm:text-4xl xl:text-5xl leading-tight mb-3 lg:mb-6">
                                    Selamat Datang<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">Kembali</span>
                                </h1>
                                <p className="text-white/80 leading-relaxed text-sm lg:text-base px-0 sm:px-0 lg:px-0 mb-4 lg:mb-0">
                                    Kelola konten website sekolah dengan mudah melalui panel admin SMP Islam Watestanjung.
                                </p>

                                {/* List Fitur Khusus Mobile */}
                                <ul className="lg:hidden space-y-2.5 text-xs text-white/90 text-left max-w-xs mx-0 px-0 sm:px-0">
                                    <li className="flex items-center gap-2.5">
                                        <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0">
                                            <i className="ph ph-newspaper text-accent-400 text-[10px]"></i>
                                        </div>
                                        Kelola berita, agenda, dan prestasi
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0">
                                            <i className="ph ph-images text-accent-400 text-[10px]"></i>
                                        </div>
                                        Upload galeri dan dokumen sekolah
                                    </li>
                                    <li className="flex items-center gap-2.5">
                                        <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center shrink-0">
                                            <i className="ph ph-shield-check text-accent-400 text-[10px]"></i>
                                        </div>
                                        Aman dan mudah digunakan
                                    </li>
                                </ul>

                                {/* List Fitur Desktop */}
                                <ul className="hidden lg:block lg:mt-10 space-y-4">
                                    <li className="flex items-center gap-3 text-sm">
                                        <div className="w-8 h-8 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center shrink-0">
                                            <i className="ph ph-newspaper text-accent-400"></i>
                                        </div>
                                        Kelola berita, agenda, dan prestasi
                                    </li>
                                    <li className="flex items-center gap-3 text-sm">
                                        <div className="w-8 h-8 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center shrink-0">
                                            <i className="ph ph-images text-accent-400"></i>
                                        </div>
                                        Upload galeri dan dokumen sekolah
                                    </li>
                                    <li className="flex items-center gap-3 text-sm">
                                        <div className="w-8 h-8 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center shrink-0">
                                            <i className="ph ph-shield-check text-accent-400"></i>
                                        </div>
                                        Aman dan mudah digunakan
                                    </li>
                                </ul>
                            </div>

                            {/* FOOTER (Hanya Desktop) */}
                            <div className="text-xs text-white/50 hidden lg:block lg:mt-0">
                                <p>© {new Date().getFullYear()} SMP Islam Watestanjung. All Rights Reserved.</p>
                                <p className="mt-1 text-white/40">
                                    Supported by <span className="font-semibold text-white/60">RPL SMK Krian 1 Sidoarjo</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right panel / Bottom panel (Mobile) */}
                    <div className="w-full lg:w-1/2 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300 rounded-t-[2rem] lg:rounded-none -mt-6 sm:-mt-8 lg:mt-0 relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:shadow-none flex-grow lg:grow-0 lg:justify-center lg:items-center lg:p-12">
                        <div className="w-full max-w-md mx-auto px-5 py-6 sm:p-8 lg:p-0 lg:max-w-md fade-in flex flex-col min-h-0 lg:min-h-0 justify-center">
                            
                            {/* Mobile logo (Dihapus karena logo sudah ada di atas, tapi ini jaga-jaga jika perlu) */}
                            <div className="hidden lg:hidden flex items-center gap-2 mb-6 sm:mb-8 justify-center">
                                {/* Kosong */}
                            </div>

                            <div className="mb-5 sm:mb-6 lg:mb-8 text-center lg:text-left">
                                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                                    Login Admin
                                </h2>
                                <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                    Masukkan email dan password Anda untuk mengakses dashboard.
                                </p>
                            </div>

                            <form onSubmit={submitLogin} className="space-y-4 sm:space-y-5" noValidate>
                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 text-left">
                                        Email
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <i className="ph ph-envelope text-base sm:text-lg"></i>
                                        </div>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={loginForm.data.email}
                                            onChange={(e) => loginForm.setData('email', e.target.value)}
                                            placeholder="admin@watestanjung.sch.id"
                                            className={`w-full pl-10 sm:pl-11 pr-4 py-3 bg-slate-50 sm:bg-white dark:bg-slate-900 border ${
                                                loginForm.errors.email
                                                    ? 'border-red-500 dark:border-red-500'
                                                    : 'border-slate-200 dark:border-slate-700'
                                            } rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow`}
                                            autoComplete="username"
                                        />
                                    </div>
                                    {loginForm.errors.email && (
                                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 text-left">{loginForm.errors.email}</p>
                                    )}
                                </div>

                                {/* Password */}
                                <div>
                                    <div className="flex items-center justify-between mb-1.5 gap-2">
                                        <label htmlFor="password" className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                                            Password
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setShowForgot(true)}
                                            className="text-[11px] sm:text-xs font-medium text-primary-600 dark:text-accent-400 hover:text-primary-700 dark:hover:text-accent-300 transition-colors shrink-0"
                                        >
                                            Lupa password?
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <i className="ph ph-lock text-base sm:text-lg"></i>
                                        </div>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            id="password"
                                            name="password"
                                            value={loginForm.data.password}
                                            onChange={(e) => loginForm.setData('password', e.target.value)}
                                            placeholder="••••••••"
                                            className={`w-full pl-10 sm:pl-11 pr-10 sm:pr-12 py-3 bg-slate-50 sm:bg-white dark:bg-slate-900 border ${
                                                loginForm.errors.password
                                                    ? 'border-red-500 dark:border-red-500'
                                                    : 'border-slate-200 dark:border-slate-700'
                                            } rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow`}
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                                            aria-label="Toggle password visibility"
                                        >
                                            <i className={`ph ${showPassword ? 'ph-eye-slash' : 'ph-eye'} text-base sm:text-lg`}></i>
                                        </button>
                                    </div>
                                    {loginForm.errors.password && (
                                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 text-left">{loginForm.errors.password}</p>
                                    )}
                                </div>

                                {/* Remember me */}
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="remember"
                                        checked={loginForm.data.remember}
                                        onChange={(e) => loginForm.setData('remember', e.target.checked)}
                                        className="w-4 h-4 text-primary-600 border-slate-300 dark:border-slate-600 rounded focus:ring-primary-500 dark:bg-slate-800 shrink-0"
                                    />
                                    <label htmlFor="remember" className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 cursor-pointer">
                                        Ingat saya di perangkat ini
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loginForm.processing}
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-medium rounded-xl shadow-lg shadow-primary-600/20 hover:shadow-primary-700/30 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                >
                                    <span>{loginForm.processing ? 'Memproses...' : 'Masuk'}</span>
                                    <i className={`ph ${loginForm.processing ? 'ph-circle-notch animate-spin' : 'ph-arrow-right'} text-base sm:text-lg`}></i>
                                </button>
                            </form>

                            {/* Kembali & Copyright */}
                            <div className="mt-6 pt-4 lg:mt-8 lg:pt-6 border-t border-slate-100 dark:border-slate-800 text-center flex flex-col gap-4">
                                <Link
                                    href="/"
                                    className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-accent-400 transition-colors"
                                >
                                    <i className="ph ph-arrow-left"></i>
                                    Kembali ke Website
                                </Link>

                                {/* Copyright Mobile Only */}
                                <div className="lg:hidden text-[10px] text-slate-400 dark:text-slate-500">
                                    <p>© {new Date().getFullYear()} SMP Islam Watestanjung. All Rights Reserved.</p>
                                    <p className="mt-1">Supported by <span className="font-semibold">RPL SMK Krian 1 Sidoarjo</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ============================== */}
            {/* FORGOT PASSWORD PAGE           */}
            {/* ============================== */}
            {showForgot && (
                <div id="page-forgot" className="min-h-screen flex flex-col lg:flex-row bg-white dark:bg-slate-950">
                    {/* Left panel / Top panel (Mobile) */}
                    <div className="w-full lg:w-1/2 relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden pt-12 pb-16 sm:pt-14 sm:pb-20 lg:py-0 flex-shrink-0 lg:flex lg:flex-col lg:justify-center">
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

                        <div className="relative z-10 px-5 sm:px-10 lg:p-12 xl:p-16 w-full max-w-2xl mx-auto lg:max-w-none flex flex-col h-full lg:h-auto lg:flex-1 lg:justify-between">
                            <div className="flex items-center gap-3 lg:gap-2 mb-5 sm:mb-6 lg:mb-0 justify-start lg:justify-start">
                                <img
                                    src="/image/logo-sekolah.png"
                                    alt="Logo SMP Islam Watestanjung"
                                    className="w-12 h-12 object-contain shrink-0"
                                />
                                <div className="text-left">
                                    <p className="font-display font-bold text-base lg:text-lg">SMP Islam Watestanjung</p>
                                    <p className="text-xs text-white/70">Unggul dalam Prestasi, Berakhlak Mulia</p>
                                </div>
                            </div>

                            <div className="max-w-md mx-0 lg:mx-0 mt-2 lg:mt-0 lg:mb-0 lg:max-w-md text-left lg:text-left flex flex-col items-start lg:items-start">
                                <div className="w-16 h-16 bg-white/10 border border-white/20 rounded-2xl flex items-center justify-center mb-4 lg:mb-6">
                                    <i className="ph ph-key text-3xl text-accent-400"></i>
                                </div>
                                <h1 className="font-display font-bold text-3xl sm:text-4xl xl:text-5xl leading-tight mb-3 lg:mb-6">
                                    Lupa<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-500">Password?</span>
                                </h1>
                                <p className="text-white/80 leading-relaxed text-sm lg:text-base px-0 lg:px-0">
                                    Jangan khawatir. Masukkan email terdaftar Anda dan kami akan mengirimkan tautan untuk mengatur ulang password.
                                </p>
                            </div>

                            <div className="text-xs text-white/50 hidden lg:block lg:mt-0">
                                <p>© {new Date().getFullYear()} SMP Islam Watestanjung. All Rights Reserved.</p>
                                <p className="mt-1 text-white/40">
                                    Supported by <span className="font-semibold text-white/60">RPL SMK Krian 1 Sidoarjo</span>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right panel / Bottom panel (Mobile) */}
                    <div className="w-full lg:w-1/2 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300 rounded-t-[2rem] lg:rounded-none -mt-6 sm:-mt-8 lg:mt-0 relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] lg:shadow-none flex-grow lg:grow-0 lg:justify-center lg:items-center lg:p-12">
                        <div className="w-full max-w-md mx-auto px-5 py-6 sm:p-8 lg:p-0 lg:max-w-md fade-in flex flex-col min-h-0 lg:min-h-0 justify-center">
                            
                            <button
                                type="button"
                                onClick={() => setShowForgot(false)}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-accent-400 transition-colors mb-6 self-start"
                            >
                                <i className="ph ph-arrow-left"></i>
                                Kembali ke Login
                            </button>

                            <div className="mb-5 sm:mb-6 lg:mb-8 text-center lg:text-left">
                                <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                                    Reset Password
                                </h2>
                                <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                    Masukkan email yang terdaftar. Kami akan mengirimkan tautan reset password ke email tersebut.
                                </p>
                            </div>

                            <form onSubmit={submitForgot} className="space-y-4 sm:space-y-5" noValidate>
                                <div>
                                    <label htmlFor="forgotEmail" className="block text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 text-left">
                                        Email Terdaftar
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                            <i className="ph ph-envelope text-base sm:text-lg"></i>
                                        </div>
                                        <input
                                            type="email"
                                            id="forgotEmail"
                                            name="email"
                                            value={forgotForm.data.email}
                                            onChange={(e) => forgotForm.setData('email', e.target.value)}
                                            placeholder="admin@watestanjung.sch.id"
                                            className={`w-full pl-10 sm:pl-11 pr-4 py-3 bg-slate-50 sm:bg-white dark:bg-slate-900 border ${
                                                forgotForm.errors.email
                                                    ? 'border-red-500 dark:border-red-500'
                                                    : 'border-slate-200 dark:border-slate-700'
                                            } rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-shadow`}
                                            autoComplete="username"
                                        />
                                    </div>
                                    {forgotForm.errors.email && (
                                        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 text-left">{forgotForm.errors.email}</p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={forgotForm.processing}
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white text-sm sm:text-base font-medium rounded-xl shadow-lg shadow-primary-600/20 hover:shadow-primary-700/30 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                >
                                    <span>{forgotForm.processing ? 'Mengirim...' : 'Kirim Tautan Reset'}</span>
                                    <i className={`ph ${forgotForm.processing ? 'ph-circle-notch animate-spin' : 'ph-paper-plane-tilt'} text-base sm:text-lg`}></i>
                                </button>
                            </form>

                            <div className="mt-6 p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                                <div className="flex gap-3">
                                    <i className="ph ph-info text-primary-600 dark:text-accent-400 text-lg sm:text-xl shrink-0 mt-0.5"></i>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed text-left">
                                        Jika email tidak terdaftar, Anda tidak akan menerima tautan reset. Hubungi administrator sekolah jika memerlukan bantuan lebih lanjut.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 pt-4 lg:mt-8 lg:pt-6 border-t border-slate-100 dark:border-slate-800 text-center flex flex-col gap-4">
                                <Link
                                    href="/"
                                    className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-accent-400 transition-colors"
                                >
                                    <i className="ph ph-arrow-left"></i>
                                    Kembali ke Website
                                </Link>

                                <div className="lg:hidden text-[10px] text-slate-400 dark:text-slate-500">
                                    <p>© {new Date().getFullYear()} SMP Islam Watestanjung. All Rights Reserved.</p>
                                    <p className="mt-1">Supported by <span className="font-semibold">RPL SMK Krian 1 Sidoarjo</span></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Toast container */}
            <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 space-y-2 max-w-[calc(100vw-2rem)] sm:max-w-sm">
                {toast && (
                    <div className={`toast flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl ${toastColors[toast.type]} animate-fade-in-up`}>
                        <i className={`ph ${toastIcons[toast.type]} text-xl shrink-0`}></i>
                        <span className="text-sm font-medium break-words">{toast.message}</span>
                    </div>
                )}
            </div>
        </>
    );
}