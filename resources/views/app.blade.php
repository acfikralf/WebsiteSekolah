<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        @php
            $siteName = 'SMP Islam Watestanjung';
            $siteUrl = rtrim(config('app.url', 'https://smpislamwatestanjung.sch.id'), '/');
            $defaultDescription = 'Website resmi SMP Islam Watestanjung. Sekolah Islam yang mengintegrasikan pendidikan umum dengan nilai-nilai keislaman.';
            $defaultImage = $siteUrl . '/image/logo-sekolah.png';

            $component = $page['component'] ?? null;
            $props = $page['props'] ?? [];

            $pageTitle = null;
            $pageDescription = $defaultDescription;
            $pageImage = $defaultImage;
            $ogType = 'website';
            $jsonLd = null;

            switch ($component) {
                case 'Home':
                    $pageTitle = 'Beranda';
                    break;
                case 'Profil':
                    $pageTitle = 'Profil';
                    $pageDescription = 'Profil SMP Islam Watestanjung: sejarah, visi dan misi, sambutan kepala sekolah, dan identitas sekolah.';
                    break;
                case 'Berita/Index':
                    $pageTitle = 'Berita';
                    $pageDescription = 'Berita dan kegiatan terbaru SMP Islam Watestanjung.';
                    break;
                case 'Berita/Show':
                    $berita = $props['berita'] ?? [];
                    $pageTitle = $berita['judul'] ?? 'Berita';
                    if (!empty($berita['ringkasan'])) {
                        $pageDescription = mb_substr(strip_tags($berita['ringkasan']), 0, 160);
                    }
                    if (!empty($berita['gambar_url'])) {
                        $pageImage = $berita['gambar_url'];
                    }
                    $ogType = 'article';
                    $jsonLd = [
                        '@context' => 'https://schema.org',
                        '@type' => 'NewsArticle',
                        'headline' => $berita['judul'] ?? $siteName,
                        'image' => [$pageImage],
                        'author' => ['@type' => 'Organization', 'name' => $siteName],
                        'publisher' => ['@type' => 'Organization', 'name' => $siteName],
                    ];
                    if (!empty($berita['tanggal'])) {
                        $jsonLd['datePublished'] = $berita['tanggal'];
                    }
                    break;
                case 'Agenda/Index':
                    $pageTitle = 'Agenda';
                    $pageDescription = 'Agenda dan jadwal kegiatan SMP Islam Watestanjung.';
                    break;
                case 'Guru/Index':
                    $pageTitle = 'Guru';
                    $pageDescription = 'Daftar guru dan tenaga pendidik SMP Islam Watestanjung.';
                    break;
                case 'Ekstrakurikuler/Index':
                    $pageTitle = 'Ekstrakurikuler';
                    $pageDescription = 'Kegiatan ekstrakurikuler SMP Islam Watestanjung: wadah pengembangan bakat, minat, dan karakter siswa.';
                    break;
                case 'Prestasi/Index':
                    $pageTitle = 'Prestasi';
                    $pageDescription = 'Prestasi siswa dan sekolah SMP Islam Watestanjung.';
                    break;
                case 'Ppdb/Index':
                    $pageTitle = 'PPDB';
                    $pageDescription = 'Informasi Penerimaan Peserta Didik Baru (PPDB) SMP Islam Watestanjung.';
                    break;
                case 'Kontak/Index':
                    $pageTitle = 'Kontak';
                    $pageDescription = 'Hubungi SMP Islam Watestanjung: alamat, telepon, dan email sekolah.';
                    break;
                case 'Mading/Index':
                    $pageTitle = 'Galeri Murid';
                    $pageDescription = 'Galeri karya murid SMP Islam Watestanjung.';
                    break;
                case 'Auth/Login':
                    $pageTitle = 'Login Admin';
                    break;
                case 'Auth/ResetPassword':
                    $pageTitle = 'Buat Password Baru';
                    break;
                case 'Auth/AcceptInvitation':
                    $pageTitle = 'Aktivasi Akun';
                    break;
                default:
                    $pageTitle = null;
                    break;
            }

            if ($component === 'Home') {
                $jsonLd = [
                    '@context' => 'https://schema.org',
                    '@type' => 'School',
                    'name' => $siteName,
                    'url' => $siteUrl,
                    'description' => $defaultDescription,
                ];
            }

            $seoTitle = $pageTitle ? $pageTitle . ' - ' . $siteName : $siteName;
            $path = trim(request()->path(), '/');
            $canonical = $siteUrl . ($path === '' ? '' : '/' . $path);
        @endphp

        <title inertia>{{ $seoTitle }}</title>

        <meta name="description" content="{{ $pageDescription }}">

        <link rel="canonical" href="{{ $canonical }}">

        <meta property="og:site_name" content="{{ $siteName }}">
        <meta property="og:title" content="{{ $seoTitle }}">
        <meta property="og:description" content="{{ $pageDescription }}">
        <meta property="og:type" content="{{ $ogType }}">
        <meta property="og:url" content="{{ $canonical }}">
        <meta property="og:image" content="{{ $pageImage }}">
        <meta property="og:locale" content="id_ID">
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="{{ $seoTitle }}">
        <meta name="twitter:description" content="{{ $pageDescription }}">
        <meta name="twitter:image" content="{{ $pageImage }}">

        @if ($jsonLd)
            <script type="application/ld+json">{!! json_encode($jsonLd, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
        @endif

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

        <!-- Phosphor Icons CDN -->
        <script src="https://unpkg.com/@phosphor-icons/web"></script>

        <!-- Favicon -->
        <link rel="icon" type="image/png" href="/image/logo-sekolah.png">
        <link rel="shortcut icon" href="/image/logo-sekolah.png">

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite('resources/js/app.jsx')
        @inertiaHead
    </head>

    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
