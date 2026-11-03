import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";

import HeadingLPSProgramDynamic from "../../../../components/HeadingLPSProgramDynamic/HeadingLPSProgramDynamic";
import LazySection from "../../../../components/LazySection/LazySection";

import { testimoniWaSliderPascaSarjanaData } from "../../../../helpers/DummyData/Pascasarjana/pascasarjanaDammyData";

// ========================================
// LAZY COMPONENTS
// ========================================

const Slider = lazy(() => import("../../../../components/Slider/Slider"));

const FasilitasPascaSarjana = lazy(
  () => import("../Components/FasilitasPascaSarjana"),
);

const PaketBelajarPascaSarjana = lazy(
  () =>
    import("../Components/PaketBelajarPascaSarjana/PaketBelajarPascaSarjana"),
);

const ProgramIntensiPascaSarjana = lazy(
  () =>
    import("../Components/ProgramIntensiPascaSarjana/ProgramIntensiPascaSarjana"),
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

const DeferredSection = ({ children, minHeight = 350 }) => (
  <LazySection minHeight={minHeight} rootMargin="300px 0px">
    <Suspense fallback={null}>{children}</Suspense>
  </LazySection>
);

// ========================================
// WEBSITE CONFIG
// ========================================

const BASE_URL = "https://apps.lesprivatmasukptn.com";

const MAIN_URL = `${BASE_URL}/les-privat-pascasarjana-terbaik`;

const SLUG_PATH = "/les-privat-pascasarjana-terbaik-di";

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
// STRUCTURED DATA
// ========================================

const createStructuredData = ({
  canonicalUrl,
  locationName,
  pageTitle,
  description,
}) => ({
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,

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
          item: MAIN_URL,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: `Les Privat Pascasarjana di ${locationName}`,
          item: canonicalUrl,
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
      "@id": `${canonicalUrl}#webpage`,

      url: canonicalUrl,
      name: pageTitle,
      description,
      inLanguage: "id-ID",

      breadcrumb: {
        "@id": `${canonicalUrl}#breadcrumb`,
      },

      publisher: {
        "@id": `${BASE_URL}/#organization`,
      },

      mainEntity: {
        "@id": `${canonicalUrl}#service`,
      },
    },

    {
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,

      name: `Les Privat Ujian Masuk Pascasarjana S2/S3 di ${locationName}`,

      serviceType: "Bimbingan Persiapan Ujian Masuk Pascasarjana",

      description,
      url: canonicalUrl,

      provider: {
        "@id": `${BASE_URL}/#organization`,
      },

      areaServed: {
        "@type": "Place",
        name: locationName,
      },
    },
  ],
});

// ========================================
// MAIN COMPONENT
// ========================================

const LesPrivatPascaSarjanaSlug = () => {
  const { slug } = useParams();

  const safeSlug = slug || "";

  const dynamicLocationName = formatSlugToTitle(safeSlug) || "Indonesia";

  // ========================================
  // DYNAMIC SEO
  // ========================================

  const canonicalUrl = `${BASE_URL}${SLUG_PATH}/${encodeURIComponent(safeSlug)}`;

  const pageTitle = `Les Privat Pascasarjana S2/S3 di ${dynamicLocationName} | LPS Education`;

  const descriptionContent = `Les privat persiapan ujian masuk S2/S3 di ${dynamicLocationName}. Bimbingan TPA, Bahasa Inggris, dan seleksi Pascasarjana bersama LPS Education.`;

  const ogDescription = `Persiapan ujian masuk Pascasarjana S2/S3 di ${dynamicLocationName}. Belajar TPA dan Bahasa Inggris secara online atau privat bersama LPS Education.`;

  const structuredData = createStructuredData({
    canonicalUrl,
    locationName: dynamicLocationName,
    pageTitle,
    description: descriptionContent,
  });

  return (
    <>
      {/* ================================= */}
      {/* SEO METADATA */}
      {/* ================================= */}

      <Helmet>
        <title>{pageTitle}</title>

        <meta name="description" content={descriptionContent} />

        <meta name="robots" content="index,follow,max-image-preview:large" />

        <link rel="canonical" href={canonicalUrl} />

        {/* OPEN GRAPH */}

        <meta property="og:locale" content="id_ID" />

        <meta property="og:type" content="website" />

        <meta property="og:title" content={pageTitle} />

        <meta property="og:description" content={ogDescription} />

        <meta property="og:url" content={canonicalUrl} />

        <meta property="og:site_name" content="LPS Education" />

        <meta property="og:image" content={OG_IMAGE} />

        <meta
          property="og:image:alt"
          content={`Les Privat Pascasarjana di ${dynamicLocationName} - LPS Education`}
        />

        {/* TWITTER CARD */}

        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content={pageTitle} />

        <meta name="twitter:description" content={descriptionContent} />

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
          city={dynamicLocationName}
          defaultProgramName={DEFAULT_PROGRAM_NAME}
          imageUrlsDesktop={pascaSarjanaImagesDesktop}
          imageUrlsMobile={pascaSarjanaImagesMobile}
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
          descriptionParagraphs={pascaSarjanaDescription}
          programName={PROGRAM_NAME}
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
          <ProfileTutor city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <UnivPengajarLps />
        </DeferredSection>

        <DeferredSection minHeight={400}>
          <GaleryBelajarSiswa />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <TestimoniWaSlider
            cityProp={dynamicLocationName}
            title={testimoniWaSliderPascaSarjanaData.title}
            description={testimoniWaSliderPascaSarjanaData.description}
          />
        </DeferredSection>

        <DeferredSection minHeight={400}>
          <SuccessStory city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <TestimoniWaSiswa cityProp={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <AllAlumniLpsImage city={dynamicLocationName} />
        </DeferredSection>

        <DeferredSection minHeight={450}>
          <ListSiswaLPS />
        </DeferredSection>

        <DeferredSection minHeight={350}>
          <SliderTestimoniSiswa city={dynamicLocationName} />
        </DeferredSection>
      </div>
    </>
  );
};

export default LesPrivatPascaSarjanaSlug;
