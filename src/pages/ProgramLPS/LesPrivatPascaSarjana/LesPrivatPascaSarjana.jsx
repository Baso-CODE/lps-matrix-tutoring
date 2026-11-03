import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";

import HeadingLPSProgramDynamic from "../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";
import LazySection from "../../../components/LazySection/LazySection";

import { testimoniWaSliderPascaSarjanaData } from "../../../helpers/DummyData/Pascasarjana/pascasarjanaDammyData";

import "./LesPrivatPascaSarjana.css";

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

const DeferredSection = ({ children, minHeight = 350 }) => (
  <LazySection minHeight={minHeight} rootMargin="300px 0px">
    <Suspense fallback={null}>{children}</Suspense>
  </LazySection>
);

// ========================================
// WEBSITE CONFIG
// ========================================

const BASE_URL = "https://apps.lesprivatmasukptn.com";

const CANONICAL_URL = `${BASE_URL}/les-privat-pascasarjana-terbaik`;

const OG_IMAGE = `${BASE_URL}/images/program/PASCA-SARJANA.webp`;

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
// SEO METADATA
// ========================================

const PAGE_TITLE = "Les Privat Pascasarjana S2/S3 | LPS Education";

const META_DESCRIPTION =
  "Les privat persiapan ujian masuk Pascasarjana S2/S3 bersama LPS Education. Belajar TPA, Bahasa Inggris, dan persiapan seleksi UI, UGM, ITB secara online atau offline.";

const OG_TITLE = "Les Privat Ujian Masuk Pascasarjana S2/S3 - LPS Education";

const OG_DESCRIPTION =
  "Persiapan seleksi Pascasarjana S2/S3 bersama LPS Education. Pendampingan TPA, Bahasa Inggris, dan ujian masuk PTN dengan pilihan belajar online atau privat.";

// ========================================
// STRUCTURED DATA
// ========================================

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "BreadcrumbList",

      "@id": `${CANONICAL_URL}#breadcrumb`,

      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${BASE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Les Privat Pascasarjana",
          item: CANONICAL_URL,
        },
      ],
    },

    {
      "@type": "EducationalOrganization",

      "@id": `${BASE_URL}/#organization`,

      name: "LPS Education",

      url: `${BASE_URL}/`,

      logo: `${BASE_URL}/images/LOGO2.webp`,
    },

    {
      "@type": "WebPage",

      "@id": `${CANONICAL_URL}#webpage`,

      url: CANONICAL_URL,

      name: PAGE_TITLE,

      description: META_DESCRIPTION,

      inLanguage: "id-ID",

      breadcrumb: {
        "@id": `${CANONICAL_URL}#breadcrumb`,
      },

      publisher: {
        "@id": `${BASE_URL}/#organization`,
      },

      mainEntity: {
        "@id": `${CANONICAL_URL}#service`,
      },
    },

    {
      "@type": "Service",

      "@id": `${CANONICAL_URL}#service`,

      name: "Les Privat Ujian Masuk Pascasarjana S2/S3",

      serviceType: "Bimbingan Persiapan Ujian Masuk Pascasarjana",

      description: META_DESCRIPTION,

      url: CANONICAL_URL,

      provider: {
        "@id": `${BASE_URL}/#organization`,
      },

      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
    },
  ],
};

// ========================================
// MAIN COMPONENT
// ========================================

export default function LesPrivatPascaSarjana() {
  return (
    <>
      {/* ================================= */}
      {/* SEO */}
      {/* ================================= */}

      <Helmet>
        <title>{PAGE_TITLE}</title>

        <meta name="description" content={META_DESCRIPTION} />

        <meta name="robots" content="index,follow,max-image-preview:large" />

        <link rel="canonical" href={CANONICAL_URL} />

        {/* OPEN GRAPH */}

        <meta property="og:locale" content="id_ID" />

        <meta property="og:type" content="website" />

        <meta property="og:title" content={OG_TITLE} />

        <meta property="og:description" content={OG_DESCRIPTION} />

        <meta property="og:url" content={CANONICAL_URL} />

        <meta property="og:site_name" content="LPS Education" />

        <meta property="og:image" content={OG_IMAGE} />

        <meta
          property="og:image:alt"
          content="Les Privat Pascasarjana S2 S3 LPS Education"
        />

        {/* TWITTER */}

        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content={OG_TITLE} />

        <meta name="twitter:description" content={META_DESCRIPTION} />

        <meta name="twitter:image" content={OG_IMAGE} />

        {/* JSON-LD */}

        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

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

        <DeferredSection minHeight={250}>
          <Slider />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <FasilitasPascaSarjana />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <PaketBelajarPascaSarjana />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <ProgramIntensiPascaSarjana />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <VisiEndMisiLps />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <ProfileTutor />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection minHeight={400}>
          <GaleryBelajarSiswa />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <TestimoniWaSlider
            title={testimoniWaSliderPascaSarjanaData.title}
            description={testimoniWaSliderPascaSarjanaData.description}
          />
        </DeferredSection>

        <DeferredSection minHeight={400}>
          <SuccessStory />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <TestimoniWaSiswa />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <AllAlumniLpsImage />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <ListSiswaLPS />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <SliderTestimoniSiswa />
        </DeferredSection>
      </div>
    </>
  );
}
