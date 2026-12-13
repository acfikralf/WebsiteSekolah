import { Link } from '@inertiajs/react';
import useReveal from '@/hooks/useReveal';
import {
    ArrowRight,
    Buildings,
    Image as ImageIcon,
} from '@phosphor-icons/react';

export default function SectionFasilitas({ fasilitas = [] }) {
    const titleRef = useReveal();

    if (fasilitas.length === 0) return null;

    return (
        <section
            id="fasilitas"
            className="py-12 sm:py-16 md:py-20 bg-white dark:bg-slate-900"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div
                    className="text-center mb-6 sm:mb-12"
                    ref={titleRef}
                >
                    <h2 className="text-xl sm:text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">
                        Fasilitas Sekolah
                    </h2>

                    <div className="w-12 sm:w-24 h-1 bg-accent-500 mx-auto mt-2 sm:mt-4 rounded-full"></div>

                    <p className="mt-2 sm:mt-4 text-[10px] sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                        Lingkungan Belajar Nyaman dengan Fasilitas Lengkap
                    </p>
                </div>

                {/* Grid Fasilitas — responsif ala Berita */}
                <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 md:gap-8">

                    {fasilitas.map((item) => (
                        <Link
                            key={item.id}
                            href={`/fasilitas/${item.id}`}
                            className="group bg-slate-50 dark:bg-slate-800 rounded-lg sm:rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 flex flex-col reveal"
                        >
                            {/* Gambar / Placeholder */}
                            <div className="relative overflow-hidden bg-slate-200 dark:bg-slate-700">

                                {item.thumbnail_url ? (
                                    <img
                                        src={item.thumbnail_url}
                                        alt={item.nama}
                                        className="w-full h-20 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                                        loading="lazy"
                                    />
                                ) : (
                                    <div className="w-full h-20 sm:h-48 flex flex-col items-center justify-center gap-1 sm:gap-2 text-slate-400 dark:text-slate-500">
                                        <Buildings
                                            size={16}
                                            className="sm:w-12 sm:h-12"
                                            weight="duotone"
                                        />
                                        <span className="text-[7px] sm:text-sm">
                                            Belum ada thumbnail
                                        </span>
                                    </div>
                                )}

                                {/* Jumlah Foto */}
                                <span className="absolute bottom-1 left-1 sm:bottom-3 sm:left-3 flex items-center gap-0.5 sm:gap-1.5 bg-black/70 backdrop-blur-sm text-white text-[7px] sm:text-xs font-semibold px-1 sm:px-3 py-0.5 sm:py-1.5 rounded sm:rounded-md">
                                    <ImageIcon
                                        size={9}
                                        className="sm:w-4 sm:h-4"
                                    />
                                    {item.jumlah_gambar ?? item.gambars?.length ?? 0}
                                    <span className="hidden sm:inline"> Foto Galeri</span>
                                </span>
                            </div>

                            {/* Konten */}
                            <div className="p-2 sm:p-6 flex flex-col flex-grow">

                                <h3 className="font-display font-bold text-[11px] sm:text-xl text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors leading-snug line-clamp-2 mb-1 sm:mb-2">
                                    {item.nama}
                                </h3>

                                {/* Deskripsi dikecilkan di HP & dibatasi 2 baris */}
                                <p className="text-[8px] sm:text-base text-slate-600 dark:text-slate-400 line-clamp-2 sm:line-clamp-none flex-grow leading-tight">
                                    {item.deskripsi_singkat ||
                                        'Informasi fasilitas sekolah.'}
                                </p>

                                {/* Lihat Detail — disembunyikan di HP seperti Berita */}
                                <div className="hidden sm:flex items-center justify-between mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-slate-200 dark:border-slate-700">
                                    <span className="text-[10px] sm:text-sm font-semibold text-primary-600 dark:text-accent-400">
                                        Lihat Detail
                                    </span>

                                    <ArrowRight
                                        size={16}
                                        className="text-primary-600 dark:text-accent-400 transition-transform group-hover:translate-x-1 sm:w-5 sm:h-5"
                                    />
                                </div>
                            </div>
                        </Link>
                    ))}

                </div>

                {/* Tombol Lihat Semua */}
                <div className="text-center mt-6 sm:mt-10 reveal">
                    <Link
                        href="/fasilitas"
                        className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-primary-600 hover:bg-primary-700 text-white text-[10px] sm:text-base font-medium rounded-md sm:rounded-xl shadow-lg shadow-primary-600/20 transition-all active:scale-95 sm:hover:-translate-y-0.5 group"
                    >
                        Lihat Semua Fasilitas

                        <ArrowRight className="ml-1.5 sm:ml-2 w-3.5 h-3.5 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

            </div>
        </section>
    );
}