import MainLayout from "@/Layouts/MainLayout";
import Hero from "@/Components/Home/Hero";
import Stats from "@/Components/Home/Stats";
import Sambutan from "@/Components/Home/Sambutan";
import VisiMisi from "@/Components/Home/VisiMisi";
import Program from "@/Components/Home/Program";
import Berita from "@/Components/Home/Berita";
import Agenda from "@/Components/Home/Agenda";
import Prestasi from "@/Components/Home/Prestasi";
import Guru from "@/Components/Home/Guru";
import Polling from "@/Components/Home/Polling";
import Kontak from "@/Components/Home/Kontak";
import { Head } from "@inertiajs/react";
import Fasilitas from "@/Components/Home/Fasilitas";
import Mading from "@/Components/Home/Mading";

export default function Home({ kepalaSekolah, profil, madings, prestasis, fasilitas }) {
    return (
        <MainLayout>
            <Head title="Beranda" />
            <Hero />
            <Stats />
            <Sambutan kepalaSekolah={kepalaSekolah} />
            <VisiMisi profil={profil} />
            <Program />
            <Berita />
            <Agenda />
            <Prestasi prestasis={prestasis} />
            <Guru />
            <Mading madings={madings} />
            <Fasilitas fasilitas={fasilitas} />
            <Polling />
            <Kontak />
        </MainLayout>
    );
}
