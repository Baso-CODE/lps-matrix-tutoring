import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";
import { useParams } from "react-router-dom";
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

const tkaDefaultProgramName =
  "Les Privat Persiapan Tes Kemampuan Akademik (TKA)";

const tkaProgramNameDisplay = "Les Privat Tes Kemampuan Akademik (TKA)";

const tkaDescription = [
  `Persiapan Intensif <span class="color-highlight">Tes Kemampuan Akademik (TKA)</span> untuk siswa SD, SMP, dan SMA/SMK. Program <span class="color-highlight">Privat Offline</span> tersedia di Jabodetabek dan <span class="color-highlight">Privat Online</span> untuk seluruh Indonesia.`,
  `TKA mengukur kemampuan akademik siswa sesuai mata pelajaran dan jenjang pendidikan. Program ini membantu siswa memahami konsep, berlatih menganalisis informasi, dan menyelesaikan soal secara sistematis.`,
  `Meskipun TKA tidak wajib diikuti oleh semua siswa, hasilnya dapat dimanfaatkan sebagai bahan pertimbangan dalam seleksi pendidikan sesuai ketentuan yang berlaku.`,
  `Materi persiapan disesuaikan dengan jenjang pendidikan siswa, mulai dari Bahasa Indonesia dan Matematika hingga mata pelajaran lain yang relevan untuk TKA SMA/SMK.`,
];

function formatSlugToTitle(value = "") {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function LesPrivatTKASlug() {
  const { slug } = useParams();
  const safeSlug = (slug || "").toLowerCase();
  const locationName = formatSlugToTitle(safeSlug) || "Indonesia";

  return (
    <>
      <ProgramSeo program="tka" slug={safeSlug} />

      <div className="container-all">
        <HeadingLPSProgramDynamic
          city={locationName}
          defaultProgramName={tkaDefaultProgramName}
          programName={tkaProgramNameDisplay}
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
          <ProfileTutor city={locationName} />
        </DeferredSection>

        <DeferredSection section="UnivPengajarLps" minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection section="AlumniLpsNew" defer minHeight={450}>
          <AlumniLpsNew city={locationName} />
        </DeferredSection>

        <DeferredSection section="GaleryBelajarSiswa" defer minHeight={400}>
          <GaleryBelajarSiswa />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider cityProp={locationName} />
        </DeferredSection>

        <DeferredSection section="SuccessStory" defer minHeight={450}>
          <SuccessStory city={locationName} />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSiswa" defer minHeight={350}>
          <TestimoniWaSiswa cityProp={locationName} />
        </DeferredSection>

        <DeferredSection section="AllAlumniLpsImage" defer minHeight={450}>
          <AllAlumniLpsImage city={locationName} />
        </DeferredSection>

        <DeferredSection section="ListSiswaLPS" defer minHeight={450}>
          <ListSiswaLPS />
        </DeferredSection>

        <DeferredSection section="SliderTestimoniSiswa" defer minHeight={350}>
          <SliderTestimoniSiswa city={locationName} />
        </DeferredSection>

        {/* <DeferredSection minHeight={200}>
          <FomoTicker namaProgram="TKA" namaWilayah={locationName} />
        </DeferredSection> */}
      </div>
    </>
  );
}
