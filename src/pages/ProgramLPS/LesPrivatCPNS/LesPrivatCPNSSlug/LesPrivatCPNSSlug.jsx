import { lazy } from "react";
import { ProgramSeo } from "../../../../seo/SeoHead.jsx";
import { useParams } from "react-router-dom";

import HeadingLPSProgramDynamic from "../../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import {
  galleryBelajarCPNSData,
  testimonialWaCPNSData,
  testimoniWaSliderData,
} from "../../../../helpers/DummyData/CPNS/cpnsDammyData";
import DeferredSection from "../../../../components/DeferredSection/DeferredSection";

// ========================================
// BELOW THE FOLD - LAZY COMPONENTS
// ========================================

const ProgramIntensifCPNS = lazy(
  () => import("../Components/ProgramIntensifCPNS/ProgramIntensifCPNS"),
);

const MateriLPSCPNS = lazy(
  () => import("../Components/MateriLPSCPNS/MateriLPSCPNS"),
);

const BenefitLolosCPNS = lazy(
  () => import("../Components/BenefitLolosCPNS/BenefitLolosCPNS"),
);

const CpnsStages = lazy(() => import("../Components/CpnsStages/CpnsStages"));

const Slider = lazy(() => import("../../../../components/Slider/Slider"));

const PaketBelajarCPNS = lazy(
  () => import("../Components/PaketBelajarCPNS/PaketBelajarCPNS"),
);

const ProgramCPNS = lazy(() => import("../Components/ProgramCPNS/ProgramCPNS"));

const ApaAjaYgDiPeroleh = lazy(
  () => import("../Components/ApaAjaYgDiPeroleh/ApaAjaYgDiPeroleh"),
);

const JadwalBelajarCPNS = lazy(
  () => import("../Components/JadwalBelajarCPNS/JadwalBelajarCPNS"),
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

const GaleryBelajarSiswa = lazy(
  () => import("../../../../components/GaleryBelajarSiswa/GaleryBelajarSiswa"),
);

const TestimoniWaSlider = lazy(
  () => import("../../../../components/TestimoniWaSlider/TestimoniWaSlider"),
);

const AsalSiswaLPS = lazy(
  () => import("../../LesPrivatUTBK/Components/AsalSiswaLPS/AsalSiswaLPS"),
);

const SuccesStoryCPNS = lazy(
  () => import("../Components/SuccesStoryCPNS/SuccesStoryCPNS"),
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
// HERO IMAGES - OPTIMIZED
// ========================================

const cpnsImagesDesktop = [
  "/images/program/program-LPS-CPNS-desktop-optimized.webp",
];

const cpnsImagesMobile = [
  "/images/program/program-LPS-CPNS-mobile-optimized.webp",
];

// ========================================
// HERO CONTENT
// ========================================

const cpnsDefaultProgramName = "Guru Les Privat CPNS Terbaik";

const cpnsProgramNameDisplay = "Les Privat Persiapan CPNS (SKD TWK, TIU, TKP)";

const cpnsDescription = [
  `Menjadi PNS adalah impian dari jutaan peserta Tes CPNS. Oleh karena itu, para peserta diharapkan memiliki kompetensi yang mumpuni untuk menghadapi seleksi CPNS, terutama pada tahap Seleksi Kompetensi Dasar (SKD) yang mencakup <span class="color-highlight">TWK, TIU, dan TKP</span>.`,

  `Bagi Anda yang sedang mencari <span class="color-highlight">les privat CPNS offline</span> maupun bimbingan belajar online persiapan SKD CPNS, <span class="color-highlight">LPS Education</span> menyediakan program yang dapat disesuaikan dengan kebutuhan peserta. Program offline tersedia sesuai cakupan layanan, sedangkan program online dapat diikuti dari berbagai wilayah Indonesia.`,

  `Program persiapan CPNS kami mencakup <span class="color-highlight">pendalaman materi, latihan soal, pembahasan, dan evaluasi</span> untuk membantu peserta meningkatkan kesiapan menghadapi seleksi.`,

  `<span class="color-highlight">LPS Education</span> menyediakan layanan bimbingan belajar CPNS melalui pembelajaran privat dan program intensif. Peserta dapat memilih metode pembelajaran sesuai kebutuhan, jadwal, dan ketersediaan layanan.`,
];

// ========================================
// HELPERS
// ========================================

function formatSlugToTitle(value = "") {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function LesPrivatCPNSSlug() {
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

      <ProgramSeo program="cpns" slug={safeSlug} />

      {/* ================================= */}
      {/* CONTENT */}
      {/* ================================= */}

      <div className="container-all">
        {/* ================================= */}
        {/* ABOVE THE FOLD */}
        {/* ================================= */}

        <HeadingLPSProgramDynamic
          defaultProgramName={cpnsDefaultProgramName}
          imageUrlsDesktop={cpnsImagesDesktop}
          imageUrlsMobile={cpnsImagesMobile}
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
          descriptionParagraphs={cpnsDescription}
          programName={cpnsProgramNameDisplay}
          city={dynamicLocationName}
        />

        {/* ================================= */}
        {/* BELOW THE FOLD */}
        {/* ================================= */}

        <DeferredSection section="ProgramIntensifCPNS" minHeight={450}>
          <ProgramIntensifCPNS />
        </DeferredSection>

        <DeferredSection section="MateriLPSCPNS" minHeight={450}>
          <MateriLPSCPNS />
        </DeferredSection>

        <DeferredSection section="BenefitLolosCPNS" minHeight={450}>
          <BenefitLolosCPNS />
        </DeferredSection>

        <DeferredSection section="CpnsStages" minHeight={450}>
          <CpnsStages />
        </DeferredSection>

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="PaketBelajarCPNS" minHeight={450}>
          <PaketBelajarCPNS />
        </DeferredSection>

        <DeferredSection section="ProgramCPNS" minHeight={450}>
          <ProgramCPNS />
        </DeferredSection>

        <DeferredSection section="ApaAjaYgDiPeroleh" minHeight={450}>
          <ApaAjaYgDiPeroleh />
        </DeferredSection>

        <DeferredSection section="JadwalBelajarCPNS" minHeight={450}>
          <JadwalBelajarCPNS />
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

        <DeferredSection section="GaleryBelajarSiswa" defer minHeight={400}>
          <GaleryBelajarSiswa
            description={galleryBelajarCPNSData.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            cityProp={dynamicLocationName}
            description={testimoniWaSliderData.description}
            title={testimoniWaSliderData.title}
          />
        </DeferredSection>

        <DeferredSection section="AsalSiswaLPS" minHeight={450}>
          <AsalSiswaLPS />
        </DeferredSection>

        <DeferredSection section="SuccesStoryCPNS" defer minHeight={450}>
          <SuccesStoryCPNS city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSiswa" defer minHeight={350}>
          <TestimoniWaSiswa
            cityProp={dynamicLocationName}
            title={testimonialWaCPNSData.title}
            description={testimonialWaCPNSData.description}
            imageDesktop={testimonialWaCPNSData.imageDesktop}
            imageMobile={testimonialWaCPNSData.imageMobile}
          />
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
}
