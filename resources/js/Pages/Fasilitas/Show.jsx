import { useState } from "react";
import { Link, Head } from "@inertiajs/react";
import MainLayout from "@/Layouts/MainLayout";
import useReveal from "@/hooks/useReveal";
import {
    ArrowLeft,
    ArrowRight,
    Buildings,
    X,
    Image as ImageIcon,
} from "@phosphor-icons/react";

export default function FasilitasShow({ fasilitas, lainnya = [] }) {
    const [lightbox, setLightbox] = useState(null);
    const titleRef = useReveal();

    return (
        <MainLayout>
            <Head title={`${fasilitas.nama} - Fasilitas Sekolah`} />

            {/* Hero */}
            <section className="bg-primary-700 dark:bg-primary-900 text-white pt-12 pb-32 relative overflow-hidden islamic-pattern">
                {fasilitas.thumbnail_url && (
                    <img
                        src={fasilitas.thumbnail_url}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover opacity-15 blur-sm"
                    />
                )}

                <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border border-white/10" />
                <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-white/10" />

                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <Link
                        href="/fasilitas"
                        className="inline-flex items-center text-accent-300 hover:text-white font-medium mb-8 transition-colors"
                    >
                        <ArrowLeft size={20} className="mr-2" />
                        Kembali ke Fasilitas
                    </Link>

                    <div ref={titleRef} className="reveal">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-accent-300 text-sm font-medium mb-5">
                            <Buildings size={18} />
                            Sarana dan Prasarana
                        </div>

                        <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-4">
                            {fasilitas.nama}
                        </h1>

                        <p className="text-primary-100 text-base md:text-lg max-w-2xl leading-relaxed">
                            Informasi lengkap mengenai fasilitas yang tersedia
                            di SMP Islam Watestanjung.
                        </p>
                    </div>
                </div>
            </section>

            {/* Konten Utama */}
            <section className="bg-slate-50 dark:bg-slate-950 pb-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
                    <article className="bg-white dark:bg-slate-900 rounded-2xl md:rounded-3xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                        {/* Thumbnail */}
                        {fasilitas.thumbnail_url && (
                            <div className="w-full max-h-[480px] overflow-hidden bg-slate-100 dark:bg-slate-800">
                                <img
                                    src={fasilitas.thumbnail_url}
                                    alt={fasilitas.nama}
                                    className="w-full max-h-[480px] object-cover"
                                />
                            </div>
                        )}

                        <div className="p-6 md:p-10 lg:p-12">
                            {/* Deskripsi Singkat */}
                            {fasilitas.deskripsi_singkat && (
                                <div className="border-l-4 border-primary-500 dark:border-accent-400 pl-5 mb-8">
                                    <p className="text-lg font-medium text-slate-600 dark:text-slate-300 italic leading-relaxed">
                                        "{fasilitas.deskripsi_singkat}"
                                    </p>
                                </div>
                            )}

                            {/* Isi Konten */}
                            <div className="mb-10">
                                <h2 className="font-display font-bold text-xl md:text-2xl text-slate-900 dark:text-white mb-4">
                                    Tentang Fasilitas
                                </h2>

                                <div className="whitespace-pre-line text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                                    {fasilitas.konten ||
                                        "Belum ada penjelasan detail untuk fasilitas ini."}
                                </div>
                            </div>

                            {/* Galeri Foto */}
                            {fasilitas.gambars?.length > 0 && (
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-5">
                                        <div>
                                            <h2 className="font-display font-bold text-xl md:text-2xl text-slate-900 dark:text-white">
                                                Galeri Fasilitas
                                            </h2>
                                            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                                Dokumentasi fasilitas sekolah
                                            </p>
                                        </div>

                                        <span className="shrink-0 text-sm text-primary-600 dark:text-accent-400 font-medium">
                                            {fasilitas.gambars.length} Foto
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                                        {fasilitas.gambars.map((gambar) => (
                                            <button
                                                key={gambar.id}
                                                type="button"
                                                onClick={() =>
                                                    setLightbox(
                                                        gambar.gambar_url,
                                                    )
                                                }
                                                className="aspect-video rounded-xl overflow-hidden cursor-pointer group relative bg-slate-100 dark:bg-slate-800 text-left"
                                            >
                                                <img
                                                    src={gambar.gambar_url}
                                                    alt={`Galeri ${fasilitas.nama}`}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />

                                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-white text-sm font-medium">
                                                        Perbesar
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </article>
                </div>
            </section>

            {/* Fasilitas Lainnya */}
            {lainnya.length > 0 && (
                <section className="bg-white dark:bg-slate-900 py-16 border-t border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-10">
                            <span className="text-primary-600 dark:text-accent-400 font-semibold text-sm tracking-wider uppercase">
                                Jelajahi
                            </span>

                            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900 dark:text-white mt-2">
                                Fasilitas Lainnya
                            </h2>

                            <div className="w-16 h-1 bg-primary-500 dark:bg-accent-400 mx-auto rounded-full mt-4" />

                            <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto">
                                Lihat berbagai fasilitas lain yang tersedia
                                untuk mendukung kegiatan belajar di sekolah.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {lainnya.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/fasilitas/${item.id}`}
                                    className="group bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-accent-400 hover:shadow-lg transition-all duration-300"
                                >
                                    <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-700 overflow-hidden flex items-center justify-center">
                                        {item.thumbnail_url ? (
                                            <img
                                                src={item.thumbnail_url}
                                                alt={item.nama}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <Buildings
                                                size={40}
                                                className="text-slate-400"
                                            />
                                        )}
                                    </div>

                                    <div className="p-5">
                                        <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors line-clamp-1">
                                            {item.nama}
                                        </h3>

                                        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                                            {item.deskripsi_singkat}
                                        </p>

                                        <span className="inline-flex items-center text-sm font-medium text-primary-600 dark:text-accent-400">
                                            Lihat Detail
                                            <ArrowRight
                                                size={16}
                                                className="ml-2 group-hover:translate-x-1 transition-transform"
                                            />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="text-center mt-10">
                            <Link
                                href="/fasilitas"
                                className="inline-flex items-center gap-2 text-primary-600 dark:text-accent-400 hover:text-primary-700 dark:hover:text-accent-300 font-semibold transition-colors"
                            >
                                Lihat Semua Fasilitas
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Lightbox */}
            {lightbox && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setLightbox(null)}
                >
                    <button
                        type="button"
                        aria-label="Tutup gambar"
                        className="absolute top-5 right-5 text-white hover:text-accent-400 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
                        onClick={() => setLightbox(null)}
                    >
                        <X size={24} />
                    </button>

                    <img
                        src={lightbox}
                        alt="Pratinjau gambar fasilitas"
                        className="max-w-full max-h-[90vh] object-contain rounded-xl"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </MainLayout>
    );
}
