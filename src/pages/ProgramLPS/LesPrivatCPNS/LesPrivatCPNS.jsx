import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";

import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";

import {
  galleryBelajarCPNSData,
  testimonialWaCPNSData,
  testimoniWaSliderData,
} from "../../../helpers/DummyData/CPNS/cpnsDammyData";

import "./LesPrivatCPNS.css";
import DeferredSection from "../../../components/DeferredSection/DeferredSection";

// ========================================
// BELOW THE FOLD - LAZY LOADING
// ========================================

const ProgramIntensifCPNS = lazy(
  () => import("./Components/ProgramIntensifCPNS/ProgramIntensifCPNS"),
);

const MateriLPSCPNS = lazy(
  () => import("./Components/MateriLPSCPNS/MateriLPSCPNS"),
);

const BenefitLolosCPNS = lazy(
  () => import("./Components/BenefitLolosCPNS/BenefitLolosCPNS"),
);

const CpnsStages = lazy(() => import("./Components/CpnsStages/CpnsStages"));

const Slider = lazy(() => import("../../../components/Slider/Slider"));

const PaketBelajarCPNS = lazy(
  () => import("./Components/PaketBelajarCPNS/PaketBelajarCPNS"),
);

const ProgramCPNS = lazy(() => import("./Components/ProgramCPNS/ProgramCPNS"));

const ApaAjaYgDiPeroleh = lazy(
  () => import("./Components/ApaAjaYgDiPeroleh/ApaAjaYgDiPeroleh"),
);

const JadwalBelajarCPNS = lazy(
  () => import("./Components/JadwalBelajarCPNS/JadwalBelajarCPNS"),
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

const AsalSiswaLPS = lazy(
  () => import("../LesPrivatUTBK/Components/AsalSiswaLPS/AsalSiswaLPS"),
);

const SuccesStoryCPNS = lazy(
  () => import("./Components/SuccesStoryCPNS/SuccesStoryCPNS"),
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
// HERO IMAGES
// ========================================

// Gunakan file asli terlebih dahulu.
// Setelah optimasi Sharp, ubah URL di sini.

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
  `Menjadi PNS adalah impian dari jutaan peserta Tes CPNS. Oleh karena itu, para peserta diharapkan memiliki kompetensi yang mumpuni untuk bisa menghadapi tes CPNS, utamanya pada tahap ujian akademik SKD CPNS <span class="color-highlight">TWK, TIU, dan TKP</span>.`,

  `Bagi Anda yang sedang mencari <span class="color-highlight">les privat CPNS offline</span> (guru les privat ke rumah) maupun les privat online persiapan SKD CPNS, Anda berada di halaman yang tepat. <span class="color-highlight">LPS Education</span> menyediakan program bimbingan belajar CPNS secara offline di wilayah Jabodetabek dan online untuk seluruh Indonesia.`,

  `Guru privat CPNS kami merupakan tutor yang berpengalaman dalam mendampingi peserta mempelajari materi seleksi CPNS. Layanan pembelajaran mencakup pendalaman materi, latihan soal, pembahasan, dan evaluasi untuk membantu meningkatkan kesiapan menghadapi seleksi.`,

  `<span class="color-highlight">LPS Education</span> adalah lembaga penyedia layanan guru les privat ke rumah untuk area Jabodetabek dan les privat online untuk seluruh Indonesia. Selain program <span class="color-highlight">les privat CPNS</span>, kami memiliki berbagai program bimbingan belajar lainnya yang dapat disesuaikan dengan kebutuhan peserta.`,
];

// ========================================
// MAIN COMPONENT
// ========================================

const LesPrivatCPNS = () => {
  return (
    <>
      {/* ================================= */}
      {/* SEO METADATA */}
      {/* ================================= */}

      <ProgramSeo program="cpns" />

      {/* ================================= */}
      {/* PAGE CONTENT */}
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
          <ProfileTutor />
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
            description={testimoniWaSliderData.description}
            title={testimoniWaSliderData.title}
          />
        </DeferredSection>

        <DeferredSection section="AsalSiswaLPS" minHeight={450}>
          <AsalSiswaLPS />
        </DeferredSection>

        <DeferredSection section="SuccesStoryCPNS" defer minHeight={450}>
          <SuccesStoryCPNS />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSiswa" defer minHeight={350}>
          <TestimoniWaSiswa
            title={testimonialWaCPNSData.title}
            description={testimonialWaCPNSData.description}
            imageDesktop={testimonialWaCPNSData.imageDesktop}
            imageMobile={testimonialWaCPNSData.imageMobile}
          />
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

export default LesPrivatCPNS;
