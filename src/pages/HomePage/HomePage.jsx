import { lazy } from "react";
import { HomepageProgramLinks } from "../../components/ProgramNavigation/ProgramNavigation.jsx";
import { StaticSeo } from "../../seo/SeoHead.jsx";
import ProfileLps from "./Components/ProfileLps/ProfileLps";

const SolusiSuksesMasukPTN = lazy(
  () => import("./Components/SolusiSuksesMasukPTN/SolusiSuksesMasukPTN"),
);
const Slider = lazy(() => import("../../components/Slider/Slider"));
const KeunggulanEndAlasanMemilih = lazy(
  () =>
    import("./Components/KeunggulanEndAlasanMemilih/KeunggulanEndAlasanMemilih"),
);
const VisiEndMisiLps = lazy(
  () => import("./Components/VisiEndMisiLps/VisiEndMisiLps"),
);
const ProgramBelajarLps = lazy(
  () => import("./Components/ProgramBelajarLps/ProgramBelajarLps"),
);
const FiturDanLayanan = lazy(
  () => import("./Components/FiturDanLayanan/FiturDanLayanan"),
);
const VideoKarantina = lazy(
  () => import("../../components/VideoKarantina/VideoKarantina"),
);
const ProfileTutor = lazy(
  () => import("./Components/ProfileTutor/ProfileTutor"),
);
const UnivPengajarLps = lazy(
  () => import("../../components/UnivPengajarLps/UnivPengajarLps"),
);
const AlumniLpsNew = lazy(
  () => import("../../components/AlumniLpsNew/AlumniLpsNew"),
);
const GaleryBelajarSiswa = lazy(
  () => import("../../components/GaleryBelajarSiswa/GaleryBelajarSiswa"),
);
const TestimoniWaSlider = lazy(
  () => import("../../components/TestimoniWaSlider/TestimoniWaSlider"),
);
const SuccessStory = lazy(
  () => import("./Components/SuccessStory/SuccessStory"),
);
const MateriUTBK2026 = lazy(
  () => import("./Components/MateriUTBK2026/MateriUTBK2026"),
);
const TestimoniWaSiswa = lazy(
  () => import("./Components/TestimoniWaSiswa/TestimoniWaSiswa"),
);
const AllAlumniLpsImage = lazy(
  () => import("../ListSiswaLPS/AllAlumniLps/AllAlumniLpsImage"),
);
const ListSiswaLPS = lazy(() => import("../ListSiswaLPS/ListSiswaLPS"));
const SliderTestimoniSiswa = lazy(
  () => import("../../components/SliderTestimoniSiswa/SliderTestimoniSiswa"),
);

import "./HomePage.css";
import DeferredSection from "../../components/DeferredSection/DeferredSection";

export default function HomePage() {

  return (
    <>
      <StaticSeo path="/" />

      <div className="container-all">
        <ProfileLps />

        <DeferredSection section="SolusiSuksesMasukPTN" minHeight={450}>
          <SolusiSuksesMasukPTN />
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

        <DeferredSection section="ProgramBelajarLps" minHeight={450}>
          <ProgramBelajarLps />
        </DeferredSection>

        <HomepageProgramLinks />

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
          <GaleryBelajarSiswa />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider />
        </DeferredSection>

        <DeferredSection section="SuccessStory" defer minHeight={450}>
          <SuccessStory />
        </DeferredSection>

        <DeferredSection section="MateriUTBK2026" minHeight={350}>
          <MateriUTBK2026 />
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
