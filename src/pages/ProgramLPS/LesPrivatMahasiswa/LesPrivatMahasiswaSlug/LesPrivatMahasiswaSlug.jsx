import { lazy } from "react";
import { ProgramSeo } from "../../../../seo/SeoHead.jsx";
import { useParams } from "react-router-dom";

import HeadingLPSProgramDynamic from "../../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import {
  galleryBelajarMahasiswaData,
  testimoniWaSliderMahasiswaData,
} from "../../../../helpers/DummyData/Mahasiswa/mahasiswa_dummyData";
import DeferredSection from "../../../../components/DeferredSection/DeferredSection";

// ========================================
// LAZY COMPONENTS
// ========================================

const LayananLPSMahasiswa = lazy(
  () => import("../Components/LayananLPSMahasiswa/LayananLPSMahasiswa"),
);

const Slider = lazy(() => import("../../../../components/Slider/Slider"));

const FasilitasMahasiswa = lazy(
  () => import("../Components/FasilitasMahasiswa/FasilitasMahasiswa"),
);

const PaketLPSMahasiswa = lazy(
  () => import("../Components/PaketLPSMahasiswa/PaketLPSMahasiswa"),
);

const AsalUniversitasMahasiswa = lazy(
  () =>
    import("../Components/AsalUniversitasMahasiswa/AsalUniversitasMahasiswa"),
);

const VisiEndMisiLps = lazy(
  () => import("../../../HomePage/Components/VisiEndMisiLps/VisiEndMisiLps"),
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

const mahasiswaImagesDesktop = [
  "/images/program/program-LPS-MAHASISWA-desktop-optimized.webp",
];

const mahasiswaImagesMobile = [
  "/images/program/program-LPS-MAHASISWA-mobile-optimized.webp",
];

const IMAGE_DIMENSIONS = {
  desktop: {
    width: 1280,
    height: 720,
  },
  mobile: {
    width: 750,
    height: 750,
  },
};

// ========================================
// HERO CONTENT
// ========================================

const DEFAULT_PROGRAM_NAME = "Program Les Privat Mahasiswa";

const PROGRAM_NAME = "Program Les Privat Mahasiswa - Privat Offline dan Online";

const mahasiswaDescription = [
  `Program <span class="color-highlight">Les Privat Mahasiswa</span> menyediakan pendampingan belajar intensif untuk berbagai mata kuliah sesuai jurusan dan universitas melalui <span class="color-highlight">Privat Offline (guru datang ke rumah)</span> maupun <span class="color-highlight">Privat Online</span>.`,

  `Tim pengajar LPS Education terdiri dari tutor berpengalaman di bidang akademik, termasuk alumni perguruan tinggi seperti UI, ITB, UGM, Unpad, IPB, dan perguruan tinggi lainnya.`,

  `Mahasiswa dapat menyampaikan kebutuhan pembelajaran serta kriteria pengajar yang diinginkan, misalnya latar belakang jurusan yang sesuai atau pengalaman menjadi asisten dosen, agar pendampingan lebih relevan dengan mata kuliah yang dipelajari.`,
];

// ========================================
// HELPERS
// ========================================

function formatSlugToTitle(value = "") {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// ========================================
// STRUCTURED DATA JSON-LD
// ========================================

// ========================================
// MAIN COMPONENT
// ========================================

const LesPrivatMahasiswaSlug = () => {
  const { slug } = useParams();

  const safeSlug = (slug || "").toLowerCase();

  const dynamicLocationName = formatSlugToTitle(safeSlug) || "Indonesia";

  // ========================================
  // DYNAMIC SEO
  // ========================================

  return (
    <>
      {/* ================================= */}
      {/* SEO METADATA */}
      {/* ================================= */}

      <ProgramSeo program="mahasiswa" slug={safeSlug} />

      {/* ================================= */}
      {/* PAGE CONTENT */}
      {/* ================================= */}

      <div className="container-all">
        {/* ================================= */}
        {/* ABOVE THE FOLD */}
        {/* ================================= */}

        <HeadingLPSProgramDynamic
          city={dynamicLocationName}
          defaultProgramName={DEFAULT_PROGRAM_NAME}
          imageUrlsDesktop={mahasiswaImagesDesktop}
          imageUrlsMobile={mahasiswaImagesMobile}
          imageDimensions={IMAGE_DIMENSIONS}
          descriptionParagraphs={mahasiswaDescription}
          programName={PROGRAM_NAME}
        />

        {/* ================================= */}
        {/* BELOW THE FOLD */}
        {/* ================================= */}

        <DeferredSection section="LayananLPSMahasiswa" minHeight={450}>
          <LayananLPSMahasiswa />
        </DeferredSection>

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="FasilitasMahasiswa" minHeight={450}>
          <FasilitasMahasiswa />
        </DeferredSection>

        <DeferredSection section="PaketLPSMahasiswa" minHeight={450}>
          <PaketLPSMahasiswa />
        </DeferredSection>

        <DeferredSection section="AsalUniversitasMahasiswa" minHeight={400}>
          <AsalUniversitasMahasiswa />
        </DeferredSection>

        <DeferredSection section="VisiEndMisiLps" minHeight={350}>
          <VisiEndMisiLps />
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
            title={galleryBelajarMahasiswaData.title}
            description={galleryBelajarMahasiswaData.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            cityProp={dynamicLocationName}
            title={testimoniWaSliderMahasiswaData.title}
            description={testimoniWaSliderMahasiswaData.description}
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

export default LesPrivatMahasiswaSlug;
