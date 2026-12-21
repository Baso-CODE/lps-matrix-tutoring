import { lazy } from "react";
import { ProgramSeo } from "../../../seo/SeoHead.jsx";
import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";
import { galleryBelajarSiswaUTBK } from "../../../helpers/DummyData/UTBK/utbk_dummyData";
import "./LesPrivatUTBK.css";
import DeferredSection from "../../../components/DeferredSection/DeferredSection";

const TigaJalurMasukPTN = lazy(
  () => import("./Components/TigaJalurMasukPTN/TigaJalurMasukPTN"),
);
const MataPelajaranLPSNew = lazy(
  () => import("./Components/MataPelajaranLPSNew/MataPelajaranLPSNew"),
);
const PerbedaanSBMPTAndSNBT = lazy(
  () => import("./Components/PerbedaanSBMPTAndSNBT/PerbedaanSBMPTAndSNBT"),
);
const MateriUjianSNBT = lazy(
  () => import("./Components/MateriUjianSNBT/MateriUjianSNBT"),
);
const Slider = lazy(() => import("../../../components/Slider/Slider"));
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
const KeunggulanEndAlasanMemilih = lazy(
  () =>
    import("../../HomePage/Components/KeunggulanEndAlasanMemilih/KeunggulanEndAlasanMemilih"),
);
const SolusiSuksesMasukPTN = lazy(
  () =>
    import("../../HomePage/Components/SolusiSuksesMasukPTN/SolusiSuksesMasukPTN"),
);
const CaraBelajarOfflineAtauOnline = lazy(
  () =>
    import("./Components/CaraBelajarOfflineAtauOnline/CaraBelajarOfflineAtauOnline"),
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

const utbkImagesDesktop = ["/images/program/program-LPS-UTBK-SNBT.webp"];
const utbkImagesMobile = [
  "/images/program/program-LPS-UTBK-SNBT-mobile-optimized.webp",
];

const utbkDescription = [
  `Program <span class="color-highlight">Super Intensif UTBK SNBT</span> menawarkan pembelajaran privat yang berfokus pada pemahaman mendalam konsep dasar dan latihan intensif untuk kesiapan UTBK. Dengan bimbingan tutor berpengalaman, kami hadir di rumah atau secara online. Program ini dirancang untuk meningkatkan keterampilan mengerjakan soal dan pemahaman materi esensial, didukung evaluasi berkala oleh <span class="color-highlight">Tim Akademik LPS Education</span> yang akan memberikan rekomendasi untuk mendukung kemajuan belajar siswa.`,
  `Tujuan program ini adalah memastikan siswa dapat meraih hasil terbaik dan lolos ke perguruan tinggi impian mereka melalui pendampingan yang fokus dan strategis.`,
];

export default function LesPrivatUTBK() {
  return (
    <>
      <ProgramSeo program="utbk" />

      <div className="container-all">
        <HeadingLPSProgramDynamic
          defaultProgramName="Les Privat Persiapan UTBK SNBT"
          programName="Bimbel & Les Privat UTBK SNBT"
          imageUrlsDesktop={utbkImagesDesktop}
          imageUrlsMobile={utbkImagesMobile}
          imageDimensions={{
            mobile: { width: 750, height: 750 },
          }}
          descriptionParagraphs={utbkDescription}
        />

        <DeferredSection section="TigaJalurMasukPTN" minHeight={450}>
          <TigaJalurMasukPTN />
        </DeferredSection>

        <DeferredSection section="MataPelajaranLPSNew" minHeight={450}>
          <MataPelajaranLPSNew />
        </DeferredSection>

        <DeferredSection section="PerbedaanSBMPTAndSNBT" minHeight={400}>
          <PerbedaanSBMPTAndSNBT />
        </DeferredSection>

        <DeferredSection section="MateriUjianSNBT" minHeight={450}>
          <MateriUjianSNBT />
        </DeferredSection>

        <DeferredSection section="Slider" defer minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection section="VisiEndMisiLps" minHeight={350}>
          <VisiEndMisiLps />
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

        <DeferredSection section="KeunggulanEndAlasanMemilih" minHeight={450}>
          <KeunggulanEndAlasanMemilih />
        </DeferredSection>

        <DeferredSection section="SolusiSuksesMasukPTN" minHeight={450}>
          <SolusiSuksesMasukPTN />
        </DeferredSection>

        <DeferredSection section="CaraBelajarOfflineAtauOnline" minHeight={450}>
          <CaraBelajarOfflineAtauOnline />
        </DeferredSection>

        <DeferredSection section="AlumniLpsNew" defer minHeight={450}>
          <AlumniLpsNew />
        </DeferredSection>

        <DeferredSection section="GaleryBelajarSiswa" defer minHeight={400}>
          <GaleryBelajarSiswa
            description={galleryBelajarSiswaUTBK.description}
          />
        </DeferredSection>

        <DeferredSection section="TestimoniWaSlider" defer minHeight={350}>
          <TestimoniWaSlider />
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
