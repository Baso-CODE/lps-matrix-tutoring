import { lazy } from "react";
import { ProgramSeo } from "../../../../seo/SeoHead.jsx";
import { useParams } from "react-router-dom";

import HeadingLPSProgramDynamic from "../../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import { testimoniWaSliderDataSDSMPSMA } from "../../../../helpers/DummyData/SDSMPSMA/sdsmpsma_dummyData";
import DeferredSection from "../../../../components/DeferredSection/DeferredSection";

// ========================================
// LAZY COMPONENTS
// ========================================

const FasilitasSDSMPSMA = lazy(
  () => import("../Components/FasilitasSDSMPSMA/FasilitasSDSMPSMA"),
);

const ProgramIntensifLpsSDSMPSMA = lazy(
  () =>
    import("../Components/ProgramIntensifLpsSDSMPSMA/ProgramIntensifLpsSDSMPSMA"),
);

const PaketBelajarSDSMPSMA = lazy(
  () => import("../Components/PaketBelajarSDSMPSMA/PaketBelajarSDSMPSMA"),
);

const Slider = lazy(() => import("../../../../components/Slider/Slider"));

const VisiEndMisiLps = lazy(
  () => import("../../../HomePage/Components/VisiEndMisiLps/VisiEndMisiLps"),
);

const ProgramBelajarLps = lazy(
  () =>
    import("../../../HomePage/Components/ProgramBelajarLps/ProgramBelajarLps"),
);

const FiturDanLayanan = lazy(
  () => import("../../../HomePage/Components/FiturDanLayanan/FiturDanLayanan"),
);

const KeunggulanEndAlasanMemilih = lazy(
  () =>
    import("../../../HomePage/Components/KeunggulanEndAlasanMemilih/KeunggulanEndAlasanMemilih"),
);

const VideoKarantina = lazy(
  () => import("../../../../components/VideoKarantina/VideoKarantina"),
);

const ProfileTutor = lazy(
  () => import("../../../HomePage/Components/ProfileTutor/ProfileTutor"),
);

const UnivPengajarLps = lazy(
  () => import("../../../../components/UnivPengajarLps/UnivPengajarLps"),
);

const AlumniLpsNew = lazy(
  () => import("../../../../components/AlumniLpsNew/AlumniLpsNew"),
);

const TestimoniWaSlider = lazy(
  () => import("../../../../components/TestimoniWaSlider/TestimoniWaSlider"),
);

const TestimoniWaSiswa = lazy(
  () =>
    import("../../../HomePage/Components/TestimoniWaSiswa/TestimoniWaSiswa"),
);

const AllAlumniLpsImage = lazy(
  () => import("../../../ListSiswaLPS/AllAlumniLps/AllAlumniLpsImage"),
);

const ListSiswaLPS = lazy(() => import("../../../ListSiswaLPS/ListSiswaLPS"));

const SliderTestimoniSiswa = lazy(
  () =>
    import("../../../../components/SliderTestimoniSiswa/SliderTestimoniSiswa"),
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

const sdsmpsmaImagesDesktop = [
  "/images/program/program-LPS-SD-desktop-optimized.webp",
  "/images/program/program-LPS-SMP-desktop-optimized.webp",
  "/images/program/program-LPS-SMA-desktop-optimized.webp",
];

const sdsmpsmaImagesMobile = [
  "/images/program/program-LPS-SD-mobile-optimized.webp",
  "/images/program/program-LPS-SMP-mobile-optimized.webp",
  "/images/program/program-LPS-SMA-mobile-optimized.webp",
];

// Sesuaikan jika hasil akhir Sharp memiliki ukuran berbeda.
// const HERO_DIMENSIONS = {
//   desktop: {
//     width: 1280,
//     height: 720,
//   },
//   mobile: {
//     width: 750,
//     height: 750,
//   },
// };

// ========================================
// HERO CONTENT
// ========================================

const PROGRAM_NAME = "Les Privat SD SMP SMA";

const sdsmpSmaDescription = [
  `<span class="color-highlight">Program Intensif Privat SD SMP SMA</span> merupakan program bimbingan belajar untuk meningkatkan pemahaman materi akademik sekolah dan persiapan ujian. Tersedia layanan <span class="color-highlight">Privat Offline (guru datang ke rumah)</span> dan <span class="color-highlight">Privat Online</span> bersama tutor berpengalaman.`,

  `Pembelajaran difokuskan pada pendalaman konsep, latihan soal, dan persiapan <span class="color-highlight">PR, Ulangan Harian, Ujian Semester, Ujian Sekolah, serta TKA (Tes Kemampuan Akademik)</span>. Perkembangan belajar siswa dimonitor dan dievaluasi oleh Tim Akademik LPS Education.`,

  `Melalui <span class="color-highlight">Program Intensif Privat SD SMP SMA</span>, LPS Education membantu siswa meningkatkan kemampuan akademik, membangun kebiasaan belajar yang baik, dan mempersiapkan diri menghadapi ujian maupun seleksi masuk sekolah unggulan.`,
];

// ========================================
// HELPERS
// ========================================

const formatSlugToTitle = (value = "") => {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

// ========================================
// MAIN COMPONENT
// ========================================

const LesPrivatSDSMPSMASlug = () => {
  const { slug } = useParams();

  const safeSlug = (slug || "").toLowerCase();

  const dynamicLocationName = formatSlugToTitle(safeSlug) || "Indonesia";

  // ========================================
  // DYNAMIC SEO METADATA
  // ========================================

  return (
    <>
      {/* ================================= */}
      {/* SEO METADATA */}
      {/* ================================= */}

      <ProgramSeo program="sekolah" slug={safeSlug} />

      {/* ================================= */}
      {/* PAGE CONTENT */}
      {/* ================================= */}

      <div className="container-all">
        {/* ================================= */}
        {/* ABOVE THE FOLD */}
        {/* ================================= */}
        <HeadingLPSProgramDynamic
          defaultProgramName={PROGRAM_NAME}
          imageUrlsDesktop={sdsmpsmaImagesDesktop}
          imageUrlsMobile={sdsmpsmaImagesMobile}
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
          descriptionParagraphs={sdsmpSmaDescription}
          programName={PROGRAM_NAME}
          city={dynamicLocationName}
        />

        {/* ================================= */}
        {/* BELOW THE FOLD */}
        {/* ================================= */}

        <DeferredSection section="FasilitasSDSMPSMA" minHeight={450}>
          <FasilitasSDSMPSMA />
        </DeferredSection>

        <DeferredSection section="ProgramIntensifLpsSDSMPSMA" minHeight={450}>
          <ProgramIntensifLpsSDSMPSMA />
        </DeferredSection>

        <DeferredSection section="PaketBelajarSDSMPSMA" minHeight={450}>
          <PaketBelajarSDSMPSMA />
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

        <DeferredSection section="KeunggulanEndAlasanMemilih" minHeight={450}>
          <KeunggulanEndAlasanMemilih />
        </DeferredSection>

        <DeferredSection section="VideoKarantina" defer minHeight={350}>
          <VideoKarantina />
        </DeferredSection>

        <DeferredSection section="ProfileTutor" minHeight={450}>
          <ProfileTutor city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="UnivPengajarLps" minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection section="AlumniLpsNew" defer minHeight={450}>
          <AlumniLpsNew city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            cityProp={dynamicLocationName}
            title={testimoniWaSliderDataSDSMPSMA.title}
            description={testimoniWaSliderDataSDSMPSMA.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSiswa" defer minHeight={350}>
          <TestimoniWaSiswa cityProp={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="AllAlumniLpsImage" defer minHeight={450}>
          <AllAlumniLpsImage city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="ListSiswaLPS" defer minHeight={450}>
          <ListSiswaLPS />
        </DeferredSection>

        <DeferredSection section="SliderTestimoniSiswa" defer minHeight={350}>
          <SliderTestimoniSiswa city={dynamicLocationName} />
        </DeferredSection>
      </div>
    </>
  );
};

export default LesPrivatSDSMPSMASlug;
