import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";

import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import {
  galleryBelajarSiswaSimakUI,
  successStoryWaSliderSimakUI,
} from "../../../helpers/DummyData/SIMAK-UI/simak-ui_dummyData";

import "./SimakUIAndKKI.css";
import DeferredSection from "../../../components/DeferredSection/DeferredSection";

// ========================================
// BELOW THE FOLD - LAZY COMPONENTS
// ========================================

const FasilitasSimakUI = lazy(
  () => import("./Components/FasilitasSimakUI/FasilitasSimakUI"),
);

const PaketBelajarSimakUI = lazy(
  () => import("./Components/PaketBelajarSimakUI/PaketBelajarSimakUI"),
);

const Slider = lazy(() => import("../../../components/Slider/Slider"));

const VisiEndMisiLps = lazy(
  () => import("../../HomePage/Components/VisiEndMisiLps/VisiEndMisiLps"),
);

const ProgramBelajarLps = lazy(
  () => import("../../HomePage/Components/ProgramBelajarLps/ProgramBelajarLps"),
);

const FiturDanLayanan = lazy(
  () => import("../../HomePage/Components/FiturDanLayanan/FiturDanLayanan"),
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

// ========================================
// DEFERRED SECTION
// ========================================

// ========================================
// WEBSITE CONFIG
// ========================================

// Gunakan OG Image yang sudah tersedia.
// Pastikan file berikut benar-benar ada di public/images/program.

// ========================================
// HERO IMAGES
// ========================================

// Tahap pertama memakai gambar asli.
// Setelah menjalankan script Sharp,
// ubah ke file optimized pada langkah 4.
const simakUIImagesDesktop = [
  "/images/program/program-LPS-SIMAK-UI-KKI-desktop-optimized.webp",
];

const simakUIImagesMobile = [
  "/images/program/program-LPS-SIMAK-UI-KKI-mobile-optimized.webp",
];
// ========================================
// HERO CONTENT
// ========================================

const simakUIDefaultProgramName =
  "Bimbingan Belajar Intensif Les Privat Simak UI";

const simakUIProgramNameDisplay =
  "Bimbingan Belajar Intensif Les Privat Simak UI dan KKI";

const simakUIDescription = [
  `Program <span class="color-highlight">Super Intensif Privat Simak UI</span> merupakan program belajar intensif untuk persiapan Seleksi Masuk Universitas Indonesia dengan sistem <span class="color-highlight">Privat Offline</span> (guru datang ke rumah) dan <span class="color-highlight">Privat Online</span>. Program disusun secara sistematis dengan pendampingan tutor berpengalaman. Pembelajaran difokuskan pada pendalaman konsep, latihan soal, dan strategi menghadapi seleksi masuk UI.`,

  `Perkembangan belajar siswa dimonitor oleh Tim Akademik LPS Education. Evaluasi dilakukan untuk mengetahui penguasaan materi dan menentukan strategi belajar berikutnya. Program ini bertujuan membantu siswa mempersiapkan diri menghadapi seleksi <span class="color-highlight">SIMAK UI dan KKI</span> sesuai program studi yang dituju.`,

  `<span class="color-highlight">LPS Education</span> menyediakan layanan persiapan <span class="color-highlight">SIMAK UI dan KKI</span> untuk siswa SMA dan alumni yang ingin mengikuti seleksi Universitas Indonesia. Pendampingan juga dapat disesuaikan dengan kebutuhan persiapan seleksi program Vokasi, Sarjana, Kelas Internasional, dan Pascasarjana sesuai ketentuan jalur penerimaan yang berlaku.`,
];

// ========================================
// STRUCTURED DATA JSON-LD
// ========================================

// ========================================
// MAIN COMPONENT
// ========================================

const SimakUIAndKKI = () => {
  return (
    <>
      {/* ================================= */}
      {/* SEO METADATA */}
      {/* ================================= */}

      <ProgramSeo program="simak" />

      {/* ================================= */}
      {/* PAGE CONTENT */}
      {/* ================================= */}

      <div className="container-all">
        {/* ================================= */}
        {/* ABOVE THE FOLD */}
        {/* ================================= */}

        <HeadingLPSProgramDynamic
          defaultProgramName={simakUIDefaultProgramName}
          imageUrlsDesktop={simakUIImagesDesktop}
          imageUrlsMobile={simakUIImagesMobile}
          imageDimensions={{
            desktop: {
              width: 1280,
              height: 720,
            },
            mobile: {
              width: 750,
              height: 750,
            },
          }}
          descriptionParagraphs={simakUIDescription}
          programName={simakUIProgramNameDisplay}
        />
        {/* ================================= */}
        {/* BELOW THE FOLD */}
        {/* ================================= */}

        <DeferredSection section="FasilitasSimakUI" minHeight={450}>
          <FasilitasSimakUI />
        </DeferredSection>

        <DeferredSection section="PaketBelajarSimakUI" minHeight={450}>
          <PaketBelajarSimakUI />
        </DeferredSection>

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="VisiEndMisiLps" minHeight={350}>
          <VisiEndMisiLps />
        </DeferredSection>

        <DeferredSection section="ProgramBelajarLps" minHeight={450}>
          <ProgramBelajarLps />
        </DeferredSection>

        <DeferredSection section="FiturDanLayanan" minHeight={450}>
          <FiturDanLayanan />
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
          <GaleryBelajarSiswa
            description={galleryBelajarSiswaSimakUI.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            title={successStoryWaSliderSimakUI.title}
            description={successStoryWaSliderSimakUI.description}
          />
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
};

export default SimakUIAndKKI;
