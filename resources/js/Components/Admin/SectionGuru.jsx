
import { useEffect, useRef, useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import {
    Plus,
    User,
    PencilSimple,
    Trash,
} from '@phosphor-icons/react';

import Modal from '@/Components/Modal';
import ConfirmModal from '@/Components/ConfirmModal';

export default function SectionGuru({ gurus = [] }) {
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [previewFoto, setPreviewFoto] = useState(null);

    const [confirmDelete, setConfirmDelete] = useState({
        show: false,
        id: null,
        nama: '',
    });

    const [isDeleting, setIsDeleting] = useState(false);

    const previewObjectUrl = useRef(null);

    const {
        data,
        setData,
        post,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        nama: '',
        jabatan: '',
        mapel: '',
        urutan: 0,
        foto: null,
        _method: 'post',
    });

    // Membersihkan preview sementara.
    const clearPreviewObjectUrl = () => {
        if (previewObjectUrl.current) {
            URL.revokeObjectURL(previewObjectUrl.current);
            previewObjectUrl.current = null;
        }
    };

    useEffect(() => {
        return () => {
            clearPreviewObjectUrl();
        };
    }, []);

    // Form tambah guru.
    const openCreate = () => {
        clearPreviewObjectUrl();
        reset();
        clearErrors();

        setEditing(null);
        setPreviewFoto(null);
        setShowForm(true);
    };

    // Form edit guru.
    const openEdit = (item) => {
        clearPreviewObjectUrl();
        clearErrors();

        setEditing(item);

        setData({
            nama: item.nama || '',
            jabatan: item.jabatan || '',
            mapel: item.mapel || '',
            urutan: item.urutan ?? 0,
            foto: null,
            _method: 'post',
        });

        // Foto lama hanya untuk preview.
        // Tidak dimasukkan ke payload upload.
        setPreviewFoto(item.foto_url || null);

        setShowForm(true);
    };

    // Tutup modal.
    const closeModal = () => {
        if (processing) return;

        clearPreviewObjectUrl();

        setShowForm(false);
        setEditing(null);
        setPreviewFoto(null);

        reset();
        clearErrors();
    };

    // Pilih foto.
    const handleFotoChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        // Validasi format.
        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/jpg',
            'image/webp',
        ];

        if (!allowedTypes.includes(file.type)) {
            alert('Format foto harus JPG, JPEG, PNG, atau WEBP.');
            e.target.value = '';
            return;
        }

        // Validasi ukuran maksimal 8 MB.
        if (file.size > 8 * 1024 * 1024) {
            alert('Ukuran file terlalu besar! Maksimal 8MB.');
            e.target.value = '';
            return;
        }

        clearPreviewObjectUrl();

        const objectUrl = URL.createObjectURL(file);
        previewObjectUrl.current = objectUrl;

        setData('foto', file);
        setPreviewFoto(objectUrl);
        clearErrors('foto');
    };

    // Simpan guru.
    const submit = (e) => {
        e.preventDefault();

        if (processing) return;

        const url = editing
            ? route('admin.guru.update', editing.id)
            : route('admin.guru.store');

        /*
         * PENTING:
         * Saat edit tanpa foto baru, data.foto bernilai null.
         * Backend tidak boleh menerima foto null untuk menimpa foto lama.
         *
         * Kita hapus field foto dari payload jika tidak ada file baru.
         */
        const payload = { ...data };

        if (!payload.foto) {
            delete payload.foto;
        }

        post(url, {
            data: payload,
            forceFormData: true,
            preserveScroll: true,

            onSuccess: () => {
                closeModal();
            },
        });
    };

    // Konfirmasi hapus.
    const handleDeleteClick = (item) => {
        setConfirmDelete({
            show: true,
            id: item.id,
            nama: item.nama,
        });
    };

    const closeDeleteModal = () => {
        if (isDeleting) return;

        setConfirmDelete({
            show: false,
            id: null,
            nama: '',
        });
    };

    // Eksekusi hapus.
    const executeDelete = () => {
        if (isDeleting || !confirmDelete.id) return;

        setIsDeleting(true);

        router.delete(
            route('admin.guru.destroy', confirmDelete.id),
            {
                preserveScroll: true,

                onSuccess: () => {
                    setConfirmDelete({
                        show: false,
                        id: null,
                        nama: '',
                    });
                },

                onFinish: () => {
                    setIsDeleting(false);
                },
            }
        );
    };

    return (
        <section id="section-guru">

            {/* Header */}
            <div className="flex items-center justify-between mb-6 gap-3">
                <div>
                    <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                        Data Guru
                    </h2>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Kelola informasi dan foto guru sekolah.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={openCreate}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors shrink-0"
                >
                    <Plus size={18} weight="bold" />
                    Tambah Guru
                </button>
            </div>

            {/* Daftar Guru */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">

                {gurus.length === 0 && (
                    <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                        <User
                            size={36}
                            className="mx-auto text-slate-400 mb-3"
                        />

                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            Belum ada data guru.
                        </p>
                    </div>
                )}

                {gurus.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                        {/* Foto */}
                        <div className="aspect-[3/4] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            {item.foto_url ? (
                                <img
                                    src={item.foto_url}
                                    alt={item.nama}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400">
                                    <User size={48} />
                                </div>
                            )}
                        </div>

                        {/* Informasi */}
                        <div className="p-3 sm:p-4">
                            <p className="font-medium text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                                {item.nama}
                            </p>

                            <p className="text-[10px] sm:text-xs text-primary-600 dark:text-accent-400 truncate mt-1">
                                {item.jabatan || '-'}
                            </p>

                            <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                                {item.mapel || '-'}
                            </p>

                            {/* Aksi */}
                            <div className="mt-3 flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => openEdit(item)}
                                    className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[10px] sm:text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                >
                                    <PencilSimple size={14} />
                                    Edit
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleDeleteClick(item)}
                                    className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 text-[10px] sm:text-xs bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-md hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                                >
                                    <Trash size={14} />
                                    Hapus
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Tambah / Edit */}
            <Modal
                show={showForm}
                onClose={closeModal}
                title={editing ? 'Edit Guru' : 'Tambah Guru'}
            >
                <form
                    onSubmit={submit}
                    encType="multipart/form-data"
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >

                    {/* Foto Profil */}
                    <div className="md:col-span-2 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                        <div className="w-24 h-32 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700">
                            {previewFoto ? (
                                <img
                                    src={previewFoto}
                                    alt="Preview foto guru"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <User
                                    size={36}
                                    className="text-slate-400"
                                />
                            )}
                        </div>

                        <div className="flex-1 w-full">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                Foto Profil
                            </label>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/jpg,image/webp"
                                onChange={handleFotoChange}
                                className="w-full text-sm text-slate-600 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 dark:file:bg-slate-800 dark:file:text-slate-300"
                            />

                            <p className="text-xs text-slate-500 mt-2">
                                Format: JPG, JPEG, PNG, WEBP. Maksimal 8MB.
                                Rasio foto 3:4.
                            </p>

                            {editing && (
                                <p className="text-xs text-primary-600 dark:text-accent-400 mt-1">
                                    Kosongkan jika ingin mempertahankan foto lama.
                                </p>
                            )}

                            {errors.foto && (
                                <p className="text-xs text-red-600 mt-1">
                                    {errors.foto}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Nama */}
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Nama Lengkap & Gelar
                        </label>

                        <input
                            type="text"
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                            required
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                        />

                        {errors.nama && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.nama}
                            </p>
                        )}
                    </div>

                    {/* Jabatan */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Jabatan
                        </label>

                        <input
                            type="text"
                            value={data.jabatan}
                            onChange={(e) => setData('jabatan', e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                        />

                        {errors.jabatan && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.jabatan}
                            </p>
                        )}
                    </div>

                    {/* Mapel */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Mapel / Keterangan
                        </label>

                        <input
                            type="text"
                            value={data.mapel}
                            onChange={(e) => setData('mapel', e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                        />

                        {errors.mapel && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.mapel}
                            </p>
                        )}
                    </div>

                    {/* Urutan */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Urutan Tampil
                        </label>

                        <input
                            type="number"
                            min="0"
                            value={data.urutan}
                            onChange={(e) => setData('urutan', e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none"
                        />

                        {errors.urutan && (
                            <p className="text-xs text-red-600 mt-1">
                                {errors.urutan}
                            </p>
                        )}
                    </div>

                    {/* Tombol */}
                    <div className="md:col-span-2 flex justify-end gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={closeModal}
                            disabled={processing}
                            className="px-6 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors"
                        >
                            Batal
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg disabled:opacity-60 transition-colors"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan'}
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Modal Konfirmasi Hapus */}
            <ConfirmModal
                show={confirmDelete.show}
                onClose={closeDeleteModal}
                onConfirm={executeDelete}
                processing={isDeleting}
                message={`Apakah Anda yakin ingin menghapus data guru "${confirmDelete.nama}"? Data yang dihapus tidak dapat dikembalikan.`}
            />
        </section>
    );
}
