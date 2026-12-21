import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";
import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";
import {
  galleryBelajarOSNData,
  successStoryWaSliderOSN,
} from "../../../helpers/DummyData/OSN/osn_dummy_data";
import "./LesPrivatOSN.css";
import DeferredSection from "../../../components/DeferredSection/DeferredSection";

const ProgramIntensiOSN = lazy(
  () => import("./Components/ProgramIntensiOSN/ProgramIntensiOSN"),
);
const Slider = lazy(() => import("../../../components/Slider/Slider"));
const FasilitasOSN = lazy(() => import("./Components/FasilitasOSN"));
const PaketBelajarOSN = lazy(
  () => import("./Components/PaketBelajarOSN/PaketBelajarOSN"),
);
const OsnCurriculumOverview = lazy(
  () => import("./Components/OsnCurriculumOverview/OsnCurriculumOverview"),
);
const OsnWinnerBenefits = lazy(
  () => import("./Components/OsnWinnerBenefits/OsnWinnerBenefits"),
);
const VisiEndMisiLps = lazy(
  () => import("../../HomePage/Components/VisiEndMisiLps/VisiEndMisiLps"),
);
const ProgramBelajarLps = lazy(
  () => import("../../HomePage/Components/ProgramBelajarLps/ProgramBelajarLps"),
);
const FiturDanLayanan = lazy(
  () => import("../../HomePage/Components/FiturDanLayanan/FiturDanLayanan"),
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

const osnImagesDescktop = ["/images/program/program-LPS-OLIMPIADE.webp"];
const osnImagesMobile = [
  "/images/program/program-LPS-OLIMPIADE-mobile-optimized.webp",
];

const osnDefaultProgramName = "Les Privat OSN, ISO, IMO, SEAMO";
const osnProgramNameDisplay = "Les Privat OSN, ISO, IMO, SEAMO";

const osnDescription = [
  `<span class='color-highlight'>LPS Education</span> - Program Les Privat OSN, ISO, IMO dirancang khusus untuk siswa yang ingin meraih prestasi luar biasa di ajang <span class='color-highlight'>Olimpiade Sains Nasional (OSN)</span> serta kompetisi internasional seperti ISO, IMO, dan SEAMO. Program ini tersedia dalam format <span class='color-highlight'>Privat Offline</span> dan <span class='color-highlight'>Privat Online</span>.`,
  `Dengan guru les privat yang berpengalaman mendampingi siswa persiapan Olimpiade di tingkat nasional maupun internasional, program ini memastikan <span class='color-highlight'>pendalaman konsep dasar</span>, penyelesaian soal-soal tingkat tinggi, dan bimbingan intensif. Progress belajar siswa dipantau secara berkala oleh Tim Akademik.`,
  `Target utama kami adalah mendukung siswa dalam meraih medali bergengsi pada ajang Olimpiade. Fokus utama kami terletak pada penguasaan materi yang mendalam dan pencapaian prestasi akademik yang luar biasa. Wujudkan potensi terbaik Anda di bidang akademik dengan <span class='color-highlight'>Program Super Intensif Privat OSN dan Olimpiade Internasional</span>.`,
];

export default function LesPrivatOSN() {
  return (
    <>
      <ProgramSeo program="osn" />

      <div className="container-all">
        <HeadingLPSProgramDynamic
          defaultProgramName={osnDefaultProgramName}
          imageUrlsDesktop={osnImagesDescktop}
          imageUrlsMobile={osnImagesMobile}
          imageDimensions={{
            mobile: { width: 750, height: 750 },
          }}
          descriptionParagraphs={osnDescription}
          programName={osnProgramNameDisplay}
        />

        <DeferredSection section="ProgramIntensiOSN" minHeight={450}>
          <ProgramIntensiOSN />
        </DeferredSection>

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="FasilitasOSN" minHeight={400}>
          <FasilitasOSN />
        </DeferredSection>

        <DeferredSection section="PaketBelajarOSN" minHeight={450}>
          <PaketBelajarOSN />
        </DeferredSection>

        <DeferredSection section="OsnCurriculumOverview" minHeight={450}>
          <OsnCurriculumOverview />
        </DeferredSection>

        <DeferredSection section="OsnWinnerBenefits" minHeight={450}>
          <OsnWinnerBenefits />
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
            title={galleryBelajarOSNData.title}
            description={galleryBelajarOSNData.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider
            description={successStoryWaSliderOSN.description}
            title={successStoryWaSliderOSN.title}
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
}
