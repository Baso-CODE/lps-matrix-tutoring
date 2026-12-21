import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";
import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";
import "./LesPrivatTKA.css";
import DeferredSection from "../../../components/DeferredSection/DeferredSection";

const StudentChallenge = lazy(
  () => import("./Components/StudentChallenge/StudentChallenge"),
);
const ProgramTKA = lazy(() => import("./Components/ProgramTKA/ProgramTKA"));
const Slider = lazy(() => import("../../../components/Slider/Slider"));
const KeunggulanEndAlasanMemilih = lazy(
  () =>
    import("../../HomePage/Components/KeunggulanEndAlasanMemilih/KeunggulanEndAlasanMemilih"),
);
const VisiEndMisiLps = lazy(
  () => import("../../HomePage/Components/VisiEndMisiLps/VisiEndMisiLps"),
);
const VideoKarantina = lazy(
  () => import("../../../components/VideoKarantina/VideoKarantina"),
);
const ProfileTutor = lazy(
  () => import("../../HomePage/Components/ProfileTutor/ProfileTutor"),
);
const UnivPengajarLps = lazy(
  () => import("../../../components/UnivPengajarLps/UnivPengajarLps"),
);
const AlumniLpsNew = lazy(
  () => import("../../../components/AlumniLpsNew/AlumniLpsNew"),
);
const GaleryBelajarSiswa = lazy(
  () => import("../../../components/GaleryBelajarSiswa/GaleryBelajarSiswa"),
);
const TestimoniWaSlider = lazy(
  () => import("../../../components/TestimoniWaSlider/TestimoniWaSlider"),
);
const SuccessStory = lazy(
  () => import("../../HomePage/Components/SuccessStory/SuccessStory"),
);
const TestimoniWaSiswa = lazy(
  () => import("../../HomePage/Components/TestimoniWaSiswa/TestimoniWaSiswa"),
);
const AllAlumniLpsImage = lazy(
  () => import("../../ListSiswaLPS/AllAlumniLps/AllAlumniLpsImage"),
);
const ListSiswaLPS = lazy(() => import("../../ListSiswaLPS/ListSiswaLPS"));
const SliderTestimoniSiswa = lazy(
  () => import("../../../components/SliderTestimoniSiswa/SliderTestimoniSiswa"),
);

const tkaImagesDesktop = [
  "/images/program/program-LPS-TKA-desktop-optimized.webp",
];

const tkaImagesMobile = [
  "/images/program/program-LPS-TKA-mobile-optimized.webp",
];

const tkaDescription = [
  `Persiapan Intensif <span class="color-highlight">Tes Kemampuan Akademik (TKA)</span> untuk siswa SD, SMP, dan SMA/SMK. Program <span class="color-highlight">Privat Offline</span> tersedia di Jabodetabek dan <span class="color-highlight">Privat Online</span> untuk seluruh Indonesia.`,
  `TKA dirancang untuk mengukur <span class="color-highlight">literasi membaca, numerasi, penalaran, dan keterampilan berpikir kritis</span> siswa secara objektif. Berbeda dengan ujian sekolah biasa yang sering hanya menguji hafalan, TKA hadir untuk melihat sejauh mana siswa dapat memahami konsep, menganalisis informasi, dan memecahkan masalah.`,
  `Meskipun TKA bersifat opsional (tidak wajib), hasil TKA dapat digunakan sebagai <span class="color-highlight">bahan pertimbangan</span> dalam seleksi jenjang pendidikan selanjutnya sesuai ketentuan yang berlaku, termasuk <span class="color-highlight">seleksi perguruan tinggi jalur SNBP</span>.`,
  `Materi Ujian TKA mencakup <span class="color-highlight">Bahasa Indonesia dan Matematika</span> untuk jenjang SD/SMP, serta tambahan <span class="color-highlight">Bahasa Inggris dan dua mata pelajaran pilihan</span> untuk SMA/SMK. Program belajar membantu siswa melatih kemampuan berpikir logis, kritis, dan sistematis.`,
];

export default function LesPrivatTKA() {
  return (
    <>
      <ProgramSeo program="tka" />

      <div className="container-all">
        <HeadingLPSProgramDynamic
          defaultProgramName="Les Privat Persiapan Tes Kemampuan Akademik (TKA)"
          programName="Siap Hadapi TKA dengan Percaya Diri Bersama LPS Education"
          imageUrlsDesktop={tkaImagesDesktop}
          imageUrlsMobile={tkaImagesMobile}
          imageDimensions={{
            desktop: { width: 1280, height: 720 },
            mobile: { width: 750, height: 750 },
          }}
          descriptionParagraphs={tkaDescription}
        />

        <DeferredSection section="StudentChallenge" minHeight={450}>
          <StudentChallenge />
        </DeferredSection>

        <DeferredSection section="ProgramTKA" minHeight={450}>
          <ProgramTKA />
        </DeferredSection>

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="KeunggulanEndAlasanMemilih" minHeight={450}>
          <KeunggulanEndAlasanMemilih />
        </DeferredSection>

        <DeferredSection section="VisiEndMisiLps" minHeight={350}>
          <VisiEndMisiLps />
        </DeferredSection>

        <DeferredSection section="VideoKarantina" defer minHeight={350}>
          <VideoKarantina />
        </DeferredSection>

        <DeferredSection section="ProfileTutor" minHeight={450}>
          <ProfileTutor />
        </DeferredSection>

        <DeferredSection section="UnivPengajarLps" minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection section="AlumniLpsNew" defer minHeight={450}>
          <AlumniLpsNew />
        </DeferredSection>

        <DeferredSection section="GaleryBelajarSiswa" defer minHeight={400}>
          <GaleryBelajarSiswa />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider />
        </DeferredSection>

        <DeferredSection section="SuccessStory" defer minHeight={450}>
          <SuccessStory />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSiswa" defer minHeight={350}>
          <TestimoniWaSiswa />
        </DeferredSection>

        <DeferredSection section="AllAlumniLpsImage" defer minHeight={450}>
          <AllAlumniLpsImage />
        </DeferredSection>

        <DeferredSection section="ListSiswaLPS" defer minHeight={450}>
          <ListSiswaLPS />
        </DeferredSection>

        <DeferredSection section="SliderTestimoniSiswa" defer minHeight={350}>
          <SliderTestimoniSiswa />
        </DeferredSection>
      </div>
    </>
  );
}
