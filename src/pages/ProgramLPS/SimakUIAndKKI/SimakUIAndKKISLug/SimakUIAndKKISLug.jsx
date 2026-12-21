import { lazy } from "react";
import { ProgramSeo } from "../../../../seo/SeoHead.jsx";
import { useParams } from "react-router-dom";

import HeadingLPSProgramDynamic from "../../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import {
  galleryBelajarSiswaSimakUI,
  successStoryWaSliderSimakUI,
} from "../../../../helpers/DummyData/SIMAK-UI/simak-ui_dummyData";
import DeferredSection from "../../../../components/DeferredSection/DeferredSection";

// ========================================
// LAZY COMPONENTS
// ========================================

const FasilitasSimakUI = lazy(
  () => import("../Components/FasilitasSimakUI/FasilitasSimakUI"),
);

const PaketBelajarSimakUI = lazy(
  () => import("../Components/PaketBelajarSimakUI/PaketBelajarSimakUI"),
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

const GaleryBelajarSiswa = lazy(
  () => import("../../../../components/GaleryBelajarSiswa/GaleryBelajarSiswa"),
);

const TestimoniWaSlider = lazy(
  () => import("../../../../components/TestimoniWaSlider/TestimoniWaSlider"),
);

const SuccessStory = lazy(
  () => import("../../../HomePage/Components/SuccessStory/SuccessStory"),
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
// CONFIG
// ========================================

// Pertahankan route slug asli.

// ========================================
// OPTIMIZED HERO IMAGES
// ========================================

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
  `Program <span class="color-highlight">Super Intensif Privat Simak UI</span> merupakan suatu bentuk program belajar fokus Intensif Persiapan Ujian Simak UI dengan sistem belajar <span class="color-highlight">Privat Offline</span> (guru datang ke rumah) dan <span class="color-highlight">Privat Online</span>. Program ini disusun secara sistematis dan didukung dengan guru les privat berpengalaman untuk program Seleksi Masuk Universitas Indonesia. Program belajar difokuskan pada pendalaman konsep dasar materi dan peningkatan keterampilan penyelesaian soal-soal Simak UI.`,

  `Progress belajar akan dimonitoring oleh Tim Akademik LPS Education. Kami akan memberikan rekomendasi yang dibutuhkan sesuai dengan progres belajar siswa. Target Program Super Intensif Simak UI adalah mengantarkan siswa <span class="color-highlight">Sukses Masuk UI sesuai jurusan yang diinginkan</span>.`,

  `<span class="color-highlight">LPS Education</span> memiliki Layanan Intensif Les Privat Simak UI dan KKI yang ditujukan untuk siswa SMA dan alumni untuk jenjang Sarjana Reguler, Vokasi (D3/D4), dan S1 Kelas Internasional UI (KKI). Selain itu, kami juga memiliki layanan Les Privat Simak UI untuk <span class="color-highlight">S2 dan S3 (Pascasarjana)</span>.`,
];

// ========================================
// HELPERS
// ========================================

const formatSlugToTitle = (value = "") => {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
};

// ========================================
// MAIN COMPONENT
// ========================================

const SimakUIAndKKISLug = () => {
  const { slug } = useParams();

  const safeSlug = (slug || "").toLowerCase();

  const dynamicLocationName = formatSlugToTitle(safeSlug) || "Indonesia";

  // ========================================
  // DYNAMIC URL
  // ========================================

  // ========================================
  // DYNAMIC SEO
  // ========================================

  return (
    <>
      {/* ================================= */}
      {/* SEO METADATA */}
      {/* ================================= */}

      <ProgramSeo program="simak" slug={safeSlug} />

      {/* ================================= */}
      {/* CONTENT */}
      {/* ================================= */}

      <div className="container-all">
        {/* ================================= */}
        {/* ABOVE THE FOLD */}
        {/* ================================= */}

        <HeadingLPSProgramDynamic
          city={dynamicLocationName}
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
          <ProfileTutor city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="UnivPengajarLps" minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection section="AlumniLpsNew" defer minHeight={450}>
          <AlumniLpsNew city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="GaleryBelajarSiswa" defer minHeight={400}>
          <GaleryBelajarSiswa
            description={galleryBelajarSiswaSimakUI.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            cityProp={dynamicLocationName}
            title={successStoryWaSliderSimakUI.title}
            description={successStoryWaSliderSimakUI.description}
          />
        </DeferredSection>

        <DeferredSection section="SuccessStory" defer minHeight={450}>
          <SuccessStory city={dynamicLocationName} />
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

export default SimakUIAndKKISLug;
