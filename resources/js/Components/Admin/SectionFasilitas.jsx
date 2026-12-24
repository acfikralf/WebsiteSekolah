import { useState, useEffect } from 'react';
import { useForm, router } from '@inertiajs/react';
import Modal from '@/Components/Modal';
import ConfirmModal from '@/Components/ConfirmModal';
import {
    Plus,
    PencilSimple,
    Trash,
    Image as ImageIcon,
    Images,
    X,
    Buildings,
    UploadSimple,
    FloppyDisk,
    MagnifyingGlass,
    Info,
    CheckCircle,
} from '@phosphor-icons/react';

export default function SectionFasilitas({ fasilitasList = [] }) {
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [previewThumb, setPreviewThumb] = useState(null);
    const [previewGambars, setPreviewGambars] = useState([]);
    const [search, setSearch] = useState('');
    const [confirmDelete, setConfirmDelete] = useState({
        show: false,
        id: null,
        nama: '',
    });
    const [isDeleting, setIsDeleting] = useState(false);

    const {
        data,
        setData,
        post,
        processing,
        reset,
        errors,
    } = useForm({
        nama: '',
        deskripsi_singkat: '',
        konten: '',
        thumbnail: null,
        gambars: [],
        _method: 'post',
    });

    // Revoke object URL hanya saat komponen unmount
    useEffect(() => {
        return () => {
            previewGambars.forEach((item) => URL.revokeObjectURL(item.url));

            if (previewThumb?.startsWith('blob:')) {
                URL.revokeObjectURL(previewThumb);
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Pencarian fasilitas
    const filteredFasilitas = fasilitasList.filter((item) =>
        item.nama?.toLowerCase().includes(search.toLowerCase())
    );

    // Tambah fasilitas
    const openCreate = () => {
        reset();
        setData('_method', 'post');
        setEditing(null);
        setPreviewThumb(null);
        setPreviewGambars([]);
        setShowForm(true);
    };

    // Edit fasilitas
    const openEdit = (item) => {
        reset();

        setData({
            nama: item.nama,
            deskripsi_singkat: item.deskripsi_singkat || '',
            konten: item.konten || '',
            thumbnail: null,
            gambars: [],
            _method: 'post',
        });

        setEditing(item);
        setPreviewThumb(item.thumbnail_url || null);
        setPreviewGambars([]);
        setShowForm(true);
    };

    // Tutup modal
    const closeModal = () => {
        setShowForm(false);
        setPreviewThumb(null);
        setPreviewGambars([]);
        setEditing(null);
        reset();
    };

    // Upload thumbnail
    const handleThumbnail = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        if (previewThumb?.startsWith('blob:')) {
            URL.revokeObjectURL(previewThumb);
        }

        setData('thumbnail', file);
        setPreviewThumb(URL.createObjectURL(file));

        e.target.value = '';
    };

    // Upload galeri secara bertahap
    const handleGambars = (e) => {
        const files = Array.from(e.target.files);

        if (!files.length) return;

        const newPreviews = files.map((file) => ({
            file,
            url: URL.createObjectURL(file),
        }));

        setData('gambars', [
            ...data.gambars,
            ...files,
        ]);

        setPreviewGambars((prev) => [
            ...prev,
            ...newPreviews,
        ]);

        e.target.value = '';
    };

    // Hapus foto baru sebelum disimpan
    const removePreviewGambar = (index) => {
        URL.revokeObjectURL(previewGambars[index].url);

        setData(
            'gambars',
            data.gambars.filter((_, i) => i !== index)
        );

        setPreviewGambars((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    // Simpan fasilitas
    const submit = (e) => {
        e.preventDefault();

        const url = editing
            ? route('admin.fasilitas.update', editing.id)
            : route('admin.fasilitas.store');

        post(url, {
            forceFormData: true,
            preserveScroll: true,
            transform: (formData) => {
                const { thumbnail, gambars, ...rest } = formData;
                const result = { ...rest };

                // Hanya kirim thumbnail jika ada file baru
                if (thumbnail) {
                    result.thumbnail = thumbnail;
                }

                // Hanya kirim gambars jika ada file baru
                if (gambars && gambars.length > 0) {
                    result.gambars = gambars;
                }

                return result;
            },
            onSuccess: () => closeModal(),
        });
    };

    // Konfirmasi hapus
    const handleDeleteClick = (item) => {
        setConfirmDelete({
            show: true,
            id: item.id,
            nama: item.nama,
        });
    };

    // Eksekusi hapus fasilitas
    const executeDelete = () => {
        setIsDeleting(true);

        router.delete(
            route('admin.fasilitas.destroy', confirmDelete.id),
            {
                preserveScroll: true,
                onSuccess: () => {
                    setConfirmDelete({
                        show: false,
                        id: null,
                        nama: '',
                    });
                },
                onFinish: () => setIsDeleting(false),
            }
        );
    };

    // Hapus foto galeri yang sudah tersimpan
    const deleteExistingImage = (gambarId) => {
        if (confirm('Hapus foto galeri ini?')) {
            router.delete(
                route('admin.fasilitas.gambar.destroy', gambarId),
                {
                    preserveScroll: true,
                }
            );
        }
    };

    const inputClass = `
        w-full px-4 py-3 rounded-xl
        border border-slate-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        text-slate-800 dark:text-white
        placeholder:text-slate-400
        outline-none transition-all
        focus:border-primary-500
        focus:ring-4 focus:ring-primary-500/10
    `;

    const labelClass = `
        block text-sm font-semibold
        text-slate-700 dark:text-slate-200 mb-2
    `;

    return (
        <section id="section-fasilitas" className="space-y-6">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
                            <Buildings size={22} weight="duotone" />
                        </div>

                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Fasilitas Sekolah
                        </h2>
                    </div>

                    <p className="text-sm text-slate-500 dark:text-slate-400 ml-11">
                        Kelola informasi dan dokumentasi fasilitas sekolah.
                    </p>
                </div>

                <button
                    onClick={openCreate}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 active:scale-[0.98] text-white text-sm font-semibold shadow-lg shadow-primary-600/20 transition-all"
                >
                    <Plus size={19} weight="bold" />
                    Tambah Fasilitas
                </button>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        <Buildings size={22} className="sm:hidden" weight="duotone" />
                        <Buildings size={25} className="hidden sm:block" weight="duotone" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
                            Total Fasilitas
                        </p>

                        <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                            {fasilitasList.length}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400">
                        <Images size={22} className="sm:hidden" weight="duotone" />
                        <Images size={25} className="hidden sm:block" weight="duotone" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
                            Total Foto Galeri
                        </p>

                        <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                            {fasilitasList.reduce(
                                (total, item) =>
                                    total + (item.gambars?.length || 0),
                                0
                            )}
                        </p>
                    </div>
                </div>
            </div>

            {/* SEARCH */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h3 className="font-bold text-slate-900 dark:text-white">
                        Daftar Fasilitas
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {filteredFasilitas.length} fasilitas ditemukan
                    </p>
                </div>

                <div className="relative w-full sm:max-w-xs">
                    <MagnifyingGlass
                        size={19}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari fasilitas..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-white outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all"
                    />
                </div>
            </div>

            {/* FACILITY CARDS */}
            {filteredFasilitas.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                    {filteredFasilitas.map((item) => (
                        <div
                            key={item.id}
                            className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                                {item.thumbnail_url ? (
                                    <img
                                        src={item.thumbnail_url}
                                        alt={item.nama}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1 sm:gap-2">
                                        <ImageIcon size={26} className="sm:hidden" />
                                        <ImageIcon size={38} className="hidden sm:block" weight="duotone" />
                                        <span className="text-[10px] sm:text-xs">
                                            Belum ada thumbnail
                                        </span>
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg bg-black/50 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium">
                                    <Images size={12} className="sm:hidden" />
                                    <Images size={15} className="hidden sm:block" />
                                    {item.gambars?.length || 0}
                                    <span className="hidden sm:inline">Foto Galeri</span>
                                </div>
                            </div>

                            <div className="p-3 sm:p-5">
                                <div className="min-h-0 sm:min-h-[85px]">
                                    <h3 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white mb-0 sm:mb-2 line-clamp-1">
                                        {item.nama}
                                    </h3>

                                    <p className="hidden sm:block text-sm leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2">
                                        {item.deskripsi_singkat || 'Belum ada deskripsi fasilitas.'}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-2 sm:pt-4 mt-2 sm:mt-3 border-t border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-1 sm:gap-2 w-full">
                                        <button
                                            type="button"
                                            onClick={() => openEdit(item)}
                                            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 flex-1 sm:flex-none px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-500/20 text-[10px] sm:text-xs font-semibold transition-colors"
                                        >
                                            <PencilSimple size={14} className="sm:hidden" />
                                            <PencilSimple size={16} className="hidden sm:block" />
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDeleteClick(item)}
                                            className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-500 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
                                            title="Hapus fasilitas"
                                        >
                                            <Trash size={15} className="sm:hidden" />
                                            <Trash size={17} className="hidden sm:block" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-16 px-5 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl text-center">
                    <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 mb-4">
                        {search ? (
                            <MagnifyingGlass size={30} />
                        ) : (
                            <Buildings size={30} weight="duotone" />
                        )}
                    </div>

                    <h3 className="font-bold text-slate-800 dark:text-white mb-1">
                        {search
                            ? 'Fasilitas tidak ditemukan'
                            : 'Belum Ada Fasilitas'}
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-5">
                        {search
                            ? 'Coba gunakan kata kunci pencarian lainnya.'
                            : 'Mulai tambahkan fasilitas sekolah agar informasi dapat ditampilkan di website.'}
                    </p>

                    {!search && (
                        <button
                            onClick={openCreate}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold transition-colors"
                        >
                            <Plus size={17} />
                            Tambah Fasilitas
                        </button>
                    )}
                </div>
            )}

            {/* FORM MODAL */}
            <Modal
                show={showForm}
                onClose={closeModal}
                title={editing ? 'Edit Fasilitas' : 'Tambah Fasilitas Baru'}
                maxWidth="max-w-4xl"
            >
                <form onSubmit={submit} className="space-y-6">

                    {/* INFORMATION */}
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-primary-50 dark:bg-primary-500/10 border border-primary-100 dark:border-primary-500/20">
                        <Info
                            size={21}
                            className="text-primary-600 dark:text-primary-400 shrink-0 mt-0.5"
                        />

                        <div>
                            <p className="text-sm font-semibold text-primary-800 dark:text-primary-300">
                                Informasi Fasilitas
                            </p>

                            <p className="text-xs text-primary-700/80 dark:text-primary-300/70 mt-1 leading-relaxed">
                                Lengkapi informasi fasilitas dan tambahkan foto agar pengunjung dapat melihat kondisi fasilitas sekolah.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* LEFT: INFORMATION */}
                        <div className="space-y-5">
                            <div>
                                <label className={labelClass}>
                                    Nama Fasilitas <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    value={data.nama}
                                    onChange={(e) => setData('nama', e.target.value)}
                                    placeholder="Contoh: Laboratorium Komputer"
                                    className={inputClass}
                                />

                                {errors.nama && (
                                    <p className="text-xs text-red-500 mt-1.5">
                                        {errors.nama}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Deskripsi Singkat
                                </label>

                                <textarea
                                    rows="3"
                                    value={data.deskripsi_singkat}
                                    onChange={(e) => setData('deskripsi_singkat', e.target.value)}
                                    placeholder="Tuliskan gambaran singkat fasilitas..."
                                    className={`${inputClass} resize-none`}
                                />

                                {errors.deskripsi_singkat && (
                                    <p className="text-xs text-red-500 mt-1.5">
                                        {errors.deskripsi_singkat}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className={labelClass}>
                                    Konten / Penjelasan Lengkap
                                </label>

                                <textarea
                                    rows="6"
                                    value={data.konten}
                                    onChange={(e) => setData('konten', e.target.value)}
                                    placeholder="Jelaskan fasilitas secara lebih detail..."
                                    className={`${inputClass} resize-y`}
                                />

                                {errors.konten && (
                                    <p className="text-xs text-red-500 mt-1.5">
                                        {errors.konten}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* RIGHT: IMAGES */}
                        <div className="space-y-5">

                            {/* THUMBNAIL */}
                            <div>
                                <label className={labelClass}>
                                    Foto Thumbnail
                                </label>

                                <label className="relative flex flex-col items-center justify-center w-full h-48 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-primary-400 cursor-pointer overflow-hidden transition-all group">
                                    {previewThumb ? (
                                        <>
                                            <img
                                                src={previewThumb}
                                                alt="Preview thumbnail"
                                                className="absolute inset-0 w-full h-full object-cover"
                                            />

                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
                                                <UploadSimple size={25} />
                                                <span className="text-sm font-semibold mt-2">
                                                    Ganti Thumbnail
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center text-center p-4">
                                            <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400 mb-3">
                                                <UploadSimple size={25} />
                                            </div>

                                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                                Klik untuk upload thumbnail
                                            </p>

                                            <p className="text-xs text-slate-400 mt-1">
                                                Format JPG, PNG atau WEBP
                                            </p>
                                        </div>
                                    )}

                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleThumbnail}
                                        className="hidden"
                                    />
                                </label>

                                {errors.thumbnail && (
                                    <p className="text-xs text-red-500 mt-1.5">
                                        {errors.thumbnail}
                                    </p>
                                )}
                            </div>

                            {/* GALLERY UPLOAD */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className={labelClass}>
                                        Foto Galeri
                                    </label>

                                    <span className="text-xs text-slate-400">
                                        {previewGambars.length} foto baru
                                    </span>
                                </div>

                                <label className="flex items-center gap-3 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 hover:border-primary-400 cursor-pointer transition-all">
                                    <div className="w-11 h-11 shrink-0 rounded-xl bg-primary-100 dark:bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
                                        <Plus size={23} weight="bold" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                                            Tambahkan Foto
                                        </p>

                                        <p className="text-xs text-slate-400 mt-1">
                                            Klik berkali-kali untuk menambah foto.
                                        </p>
                                    </div>

                                    <UploadSimple size={20} className="text-slate-400" />

                                    <input
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={handleGambars}
                                        className="hidden"
                                    />
                                </label>

                                {/* EXISTING IMAGES */}
                                {editing?.gambars?.length > 0 && (
                                    <div className="mt-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                                                Foto Tersimpan
                                            </p>

                                            <span className="text-xs text-slate-400">
                                                {editing.gambars.length} foto
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-3 gap-2">
                                            {editing.gambars.map((g) => (
                                                <div
                                                    key={g.id}
                                                    className="relative aspect-square rounded-xl overflow-hidden group"
                                                >
                                                    <img
                                                        src={g.gambar_url}
                                                        alt="Foto fasilitas"
                                                        className="w-full h-full object-cover"
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => deleteExistingImage(g.id)}
                                                        className="absolute top-1.5 right-1.5 w-7 h-7 flex items-center justify-center rounded-lg bg-red-500 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                                        title="Hapus foto"
                                                    >
                                                        <X size={15} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* NEW IMAGE PREVIEW */}
                                {previewGambars.length > 0 && (
                                    <div className="mt-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-xs font-semibold text-primary-600 dark:text-primary-400">
                                                Foto Baru
                                            </p>

                                            <span className="text-xs text-slate-400">
                                                {previewGambars.length} foto dipilih
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-3 gap-2">
                                            {previewGambars.map((item, i) => (
                                                <div
                                                    key={i}
                                                    className="relative aspect-square rounded-xl overflow-hidden group border border-primary-200 dark:border-primary-500/30"
                                                >
                                                    <img
                                                        src={item.url}
                                                        alt={`Preview ${i + 1}`}
                                                        className="w-full h-full object-cover"
                                                    />

                                                    <button
                                                        type="button"
                                                        onClick={() => removePreviewGambar(i)}
                                                        className="absolute top-1.5 right-1.5 w-7 h-7 flex items-center justify-center rounded-lg bg-red-500 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                                        title="Hapus foto"
                                                    >
                                                        <X size={15} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {errors.gambars && (
                                    <p className="text-xs text-red-500 mt-1.5">
                                        {errors.gambars}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 pt-5 border-t border-slate-200 dark:border-slate-800">
                        <p className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400">
                            <CheckCircle size={15} />
                            Pastikan informasi sudah benar.
                        </p>

                        <div className="flex w-full sm:w-auto gap-2">
                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={processing}
                                className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors disabled:opacity-50"
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold shadow-lg shadow-primary-600/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {processing ? (
                                    <>
                                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        <FloppyDisk size={18} />
                                        {editing
                                            ? 'Simpan Perubahan'
                                            : 'Simpan Fasilitas'}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </Modal>

            {/* DELETE CONFIRMATION */}
            <ConfirmModal
                show={confirmDelete.show}
                onClose={() => setConfirmDelete({
                    show: false,
                    id: null,
                    nama: '',
                })}
                onConfirm={executeDelete}
                processing={isDeleting}
                message={`Hapus fasilitas "${confirmDelete.nama}" secara permanen?`}
            />

        </section>
    );
}