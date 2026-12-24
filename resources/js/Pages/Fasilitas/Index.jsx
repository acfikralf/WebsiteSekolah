import { Link, Head } from "@inertiajs/react";
import MainLayout from "@/Layouts/MainLayout";
import useReveal from "@/hooks/useReveal";
import {
    ArrowRight,
    Buildings,
    Image as ImageIcon,
} from "@phosphor-icons/react";

export default function FasilitasIndex({ fasilitasList = [] }) {
    const titleRef = useReveal();

    return (
        <MainLayout>
            <Head title="Fasilitas Sekolah" />

            {/* ===== HERO SECTION ===== */}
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
                            <Buildings size={16} /> Sarana dan Prasarana
                        </p>
                        <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-4 text-white">
                            Fasilitas
                            <span className="text-accent-300"> Sekolah</span>
                        </h1>
                        <p className="text-lg text-white/90 max-w-2xl">
                            Berbagai sarana dan prasarana yang disediakan
                            untuk mendukung kenyamanan serta kegiatan belajar
                            mengajar di SMP Islam Watestanjung.
                        </p>
                    </div>
                </div>
            </section>

            {/* ===== DAFTAR FASILITAS ===== */}
            <section className="py-10 sm:py-16 md:py-20 bg-slate-50 dark:bg-slate-950 min-h-[50vh]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="text-center mb-7 sm:mb-12 reveal">
                        <h2 className="text-xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                            Jelajahi Fasilitas Kami
                        </h2>

                        <div className="w-12 sm:w-20 h-1 bg-accent-500 mx-auto mt-2 sm:mt-4 rounded-full"></div>

                        <p className="mt-2 sm:mt-4 text-[10px] sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                            Kenali lebih dekat berbagai fasilitas yang tersedia
                            untuk menunjang aktivitas dan prestasi murid.
                        </p>
                    </div>

                    {/* Grid */}
                    {fasilitasList.length > 0 ? (
                        <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 md:gap-8">
                            {fasilitasList.map((item) => {
                                const jumlahFoto =
                                    item.gambars_count ??
                                    item.jumlah_gambar ??
                                    item.gambars?.length ??
                                    0;

                                return (
                                    <Link
                                        key={item.id}
                                        href={`/fasilitas/${item.id}`}
                                        className="group bg-white dark:bg-slate-900 rounded-lg sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800 hover:border-primary-300 dark:hover:border-primary-700 flex flex-col reveal"
                                    >
                                        {/* Gambar */}
                                        <div className="relative bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                            {item.thumbnail_url ? (
                                                <img
                                                    src={item.thumbnail_url}
                                                    alt={item.nama}
                                                    loading="lazy"
                                                    className="w-full h-20 sm:h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-20 sm:h-52 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 gap-1 sm:gap-2">
                                                    <Buildings
                                                        size={16}
                                                        className="sm:w-12 sm:h-12"
                                                        weight="duotone"
                                                    />
                                                    <span className="text-[7px] sm:text-xs">
                                                        Belum ada gambar
                                                    </span>
                                                </div>
                                            )}

                                            {/* Badge jumlah foto */}
                                            <span className="absolute top-1.5 left-1.5 sm:top-4 sm:left-4 flex items-center gap-0.5 sm:gap-1.5 bg-accent-500 text-white text-[7px] sm:text-xs font-medium px-1.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow">
                                                <ImageIcon
                                                    size={9}
                                                    className="sm:w-4 sm:h-4"
                                                />
                                                {jumlahFoto}
                                                <span className="hidden sm:inline">
                                                    {" "}
                                                    Foto
                                                </span>
                                            </span>
                                        </div>

                                        {/* Konten */}
                                        <div className="p-2 sm:p-6 flex flex-col flex-grow">
                                            <h3 className="font-display font-bold text-[10px] sm:text-xl text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors line-clamp-2 mb-1 sm:mb-3 leading-snug">
                                                {item.nama}
                                            </h3>

                                            <p className="text-[8px] sm:text-base text-slate-600 dark:text-slate-400 line-clamp-2 flex-grow mb-2 sm:mb-4 leading-tight">
                                                {item.deskripsi_singkat ||
                                                    "Informasi fasilitas sekolah."}
                                            </p>

                                            <div className="hidden sm:flex items-center justify-between mt-auto pt-3 sm:pt-4 border-t border-slate-100 dark:border-slate-800">
                                                <span className="text-[9px] sm:text-sm font-semibold text-primary-600 dark:text-accent-400">
                                                    Lihat Detail
                                                </span>

                                                <ArrowRight
                                                    size={15}
                                                    className="text-primary-600 dark:text-accent-400 transition-transform group-hover:translate-x-1 sm:w-5 sm:h-5"
                                                />
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center py-16 sm:py-24 bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 reveal">
                            <Buildings
                                size={40}
                                className="mx-auto mb-4 text-slate-400 dark:text-slate-600 sm:w-14 sm:h-14"
                                weight="duotone"
                            />

                            <h3 className="text-base sm:text-xl font-bold text-slate-700 dark:text-white">
                                Belum Ada Fasilitas
                            </h3>

                            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                Informasi fasilitas sekolah belum tersedia.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}