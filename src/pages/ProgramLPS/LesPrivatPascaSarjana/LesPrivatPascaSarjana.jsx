import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";

import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import { testimoniWaSliderPascaSarjanaData } from "../../../helpers/DummyData/Pascasarjana/pascasarjanaDammyData";

import "./LesPrivatPascaSarjana.css";
import DeferredSection from "../../../components/DeferredSection/DeferredSection";

// ========================================
// LAZY COMPONENTS
// ========================================

const Slider = lazy(() => import("../../../components/Slider/Slider"));

const FasilitasPascaSarjana = lazy(
  () => import("./Components/FasilitasPascaSarjana"),
);

const PaketBelajarPascaSarjana = lazy(
  () =>
    import("./Components/PaketBelajarPascaSarjana/PaketBelajarPascaSarjana"),
);

const ProgramIntensiPascaSarjana = lazy(
  () =>
    import("./Components/ProgramIntensiPascaSarjana/ProgramIntensiPascaSarjana"),
);

const VisiEndMisiLps = lazy(
  () => import("../../HomePage/Components/VisiEndMisiLps/VisiEndMisiLps"),
);

const ProfileTutor = lazy(
  () => import("../../HomePage/Components/ProfileTutor/ProfileTutor"),
);

const UnivPengajarLps = lazy(
  () => import("../../../components/UnivPengajarLps/UnivPengajarLps"),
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

// ========================================
// OPTIMIZED HERO IMAGES
// ========================================

const pascaSarjanaImagesDesktop = [
  "/images/program/program-LPS-PASCASARJANA-desktop-optimized.webp",
];

const pascaSarjanaImagesMobile = [
  "/images/program/program-LPS-PASCASARJANA-mobile-optimized.webp",
];

// ========================================
// HERO CONTENT
// ========================================

const DEFAULT_PROGRAM_NAME = "Les Privat Ujian Masuk Pascasarjana (S2/S3)";

const PROGRAM_NAME =
  "Super Intensif Privat Ujian Masuk Simak UI S2/S3 & Pascasarjana PTN Favorit";

const pascaSarjanaDescription = [
  `Menghadapi ujian masuk Pascasarjana seperti <span class="color-highlight">SIMAK UI S2/S3</span> dan seleksi Pascasarjana universitas lainnya membutuhkan strategi belajar yang tepat, pemahaman materi mendalam, serta pendampingan secara intensif.`,

  `<span class="color-highlight">LPS Education</span> menyediakan program les privat persiapan ujian masuk Pascasarjana S2/S3 untuk berbagai perguruan tinggi, antara lain UI, UGM, ITB, Unpad, UNJ, Unair, dan perguruan tinggi lainnya.`,

  `Layanan kami mencakup persiapan SIMAK UI S2/S3, seleksi Pascasarjana Unpad, ITB, UGM, serta program seleksi Pascasarjana PTN lainnya sesuai kebutuhan peserta.`,

  `Program belajar difokuskan pada pendalaman konsep dan latihan soal ujian masuk Pascasarjana, khususnya <span class="color-highlight">Tes Potensi Akademik (TPA) dan Bahasa Inggris</span>, dengan jadwal belajar yang fleksibel.`,
];

// ========================================
// MAIN COMPONENT
// ========================================

export default function LesPrivatPascaSarjana() {
  return (
    <>
      {/* ================================= */}
      {/* SEO */}
      {/* ================================= */}

      <ProgramSeo program="pascasarjana" />

      {/* ================================= */}
      {/* PAGE CONTENT */}
      {/* ================================= */}

      <div className="container-all">
        {/* ================================= */}
        {/* ABOVE THE FOLD */}
        {/* ================================= */}

        <HeadingLPSProgramDynamic
          defaultProgramName={DEFAULT_PROGRAM_NAME}
          imageUrlsDesktop={pascaSarjanaImagesDesktop}
          imageUrlsMobile={pascaSarjanaImagesMobile}
          descriptionParagraphs={pascaSarjanaDescription}
          programName={PROGRAM_NAME}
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
        />

        {/* ================================= */}
        {/* BELOW THE FOLD */}
        {/* ================================= */}

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="FasilitasPascaSarjana" minHeight={450}>
          <FasilitasPascaSarjana />
        </DeferredSection>

        <DeferredSection section="PaketBelajarPascaSarjana" minHeight={450}>
          <PaketBelajarPascaSarjana />
        </DeferredSection>

        <DeferredSection section="ProgramIntensiPascaSarjana" minHeight={450}>
          <ProgramIntensiPascaSarjana />
        </DeferredSection>

        <DeferredSection section="VisiEndMisiLps" minHeight={350}>
          <VisiEndMisiLps />
        </DeferredSection>

        <DeferredSection section="ProfileTutor" minHeight={450}>
          <ProfileTutor />
        </DeferredSection>

        <DeferredSection section="UnivPengajarLps" minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection section="GaleryBelajarSiswa" defer minHeight={400}>
          <GaleryBelajarSiswa />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            title={testimoniWaSliderPascaSarjanaData.title}
            description={testimoniWaSliderPascaSarjanaData.description}
          />
        </DeferredSection>

        <DeferredSection section="SuccessStory" defer minHeight={400}>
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
