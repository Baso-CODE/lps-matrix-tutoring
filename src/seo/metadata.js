export const SITE_URL = "https://apps.lesprivatmasukptn.com";
export const SITE_NAME = "LPS Education";
const HOME = SITE_URL + "/";
const ORG = HOME + "#organization";
const WEBSITE = HOME + "#website";
const LOGO = SITE_URL + "/images/LOGO2.webp";
const BANNER = SITE_URL + "/images/banner.webp";

const programs = {
  utbk: {
    path: "/les-privat-utbk-terbaik",
    name: "Bimbel dan Les Privat UTBK SNBT",
    title: "Bimbel & Les Privat UTBK SNBT Online dan Offline",
    description: "Persiapan UTBK SNBT bersama LPS Education melalui les privat online dan offline. Belajar materi ujian, latihan soal, dan strategi masuk PTN favorit.",
    localTitle: (city) => `Bimbel & Les Privat UTBK SNBT di ${city}`,
    localDescription: (city) => `Persiapan UTBK SNBT di ${city} bersama LPS Education. Les privat online, latihan soal dan pendampingan tutor. Privat ke rumah sesuai area layanan.`,
    image: "program-LPS-UTBK-SNBT.webp",
  },
  cpns: {
    path: "/bimbel-persiapan-cpns-terbaik",
    name: "Bimbel CPNS SKD",
    title: "Bimbel CPNS Online & Les Privat SKD TWK TIU TKP",
    description: "Persiapan tes CPNS bersama LPS Education. Bimbel CPNS online dan les privat offline Jabodetabek untuk materi SKD, TWK, TIU, TKP, dan latihan soal.",
    localTitle: (city) => `Bimbel CPNS di ${city} | TWK TIU TKP`,
    localDescription: (city) => `Persiapan tes CPNS di ${city} bersama LPS Education. Bimbel CPNS online untuk materi SKD, TWK, TIU, TKP, dan latihan soal intensif.`,
    image: "program-LPS-CPNS-desktop-optimized.webp",
  },
  simak: {
    path: "/bimbel-persiapan-masuk-ui-kki-terbaik",
    name: "Bimbel SIMAK UI dan KKI",
    title: "Bimbel SIMAK UI & KKI Online dan Offline",
    description: "Persiapan SIMAK UI dan KKI bersama LPS Education. Bimbel dan les privat online maupun offline dengan tutor berpengalaman, latihan soal, serta evaluasi belajar.",
    localTitle: (city) => `Bimbel SIMAK UI & KKI di ${city}`,
    localDescription: (city) => `Bimbel SIMAK UI dan KKI di ${city} bersama LPS Education. Les privat online, latihan soal, serta evaluasi belajar. Privat ke rumah sesuai area layanan.`,
    image: "program-LPS-SIMAK-UI-KKI-desktop-optimized.webp",
  },
  mahasiswa: {
    path: "/les-privat-mahasiswa-terbaik",
    name: "Les Privat Mahasiswa",
    title: "Les Privat Mahasiswa Online & Offline",
    description: "Les privat mahasiswa untuk berbagai mata kuliah bersama LPS Education. Tersedia tutor berpengalaman, pembelajaran online, dan privat ke rumah sesuai area layanan.",
    localTitle: (city) => `Les Privat Mahasiswa di ${city}`,
    localDescription: (city) => `Les privat mahasiswa di ${city} bersama LPS Education. Bimbingan berbagai mata kuliah secara online dan privat ke rumah sesuai area layanan.`,
    image: "program-LPS-MAHASISWA-desktop-optimized.webp",
  },
  sekolah: {
    path: "/les-privat-sd-smp-sma-terbaik",
    name: "Les Privat SD SMP SMA",
    title: "Les Privat SD SMP SMA Online & ke Rumah",
    description: "Les privat SD, SMP, dan SMA bersama LPS Education. Guru datang ke rumah atau belajar online, tersedia berbagai mata pelajaran dan persiapan ujian.",
    localTitle: (city) => `Les Privat SD SMP SMA di ${city}`,
    localDescription: (city) => `Les privat SD, SMP, dan SMA di ${city} bersama LPS Education. Tersedia guru privat online dan kunjungan ke rumah sesuai area layanan.`,
    image: "program-LPS-SD-desktop-optimized.webp",
  },
  pascasarjana: {
    path: "/les-privat-pascasarjana-terbaik",
    name: "Les Privat Pascasarjana S2/S3",
    title: "Les Privat Pascasarjana S2/S3",
    description: "Les privat persiapan ujian masuk Pascasarjana S2/S3 bersama LPS Education. Belajar TPA, Bahasa Inggris, dan persiapan seleksi UI, UGM, ITB secara online atau offline.",
    localTitle: (city) => `Les Privat Pascasarjana S2/S3 di ${city}`,
    localDescription: (city) => `Les privat persiapan ujian masuk S2/S3 di ${city}. Bimbingan TPA, Bahasa Inggris, dan seleksi Pascasarjana bersama LPS Education.`,
    image: "program-LPS-PASCASARJANA-desktop-optimized.webp",
  },
  tka: {
    path: "/les-privat-tes-kemampuan-akademik",
    name: "Bimbel dan Les Privat TKA",
    title: "Bimbel & Les Privat TKA SD SMP SMA",
    description: "Ikuti bimbel dan les privat TKA SD, SMP, SMA/SMK bersama LPS Education. Persiapan Tes Kemampuan Akademik online dan offline dengan tutor berpengalaman.",
    localTitle: (city) => `Les Privat TKA SD SMP SMA di ${city}`,
    localDescription: (city) => `Persiapan Tes Kemampuan Akademik di ${city} bersama LPS Education. Les privat TKA SD, SMP, SMA/SMK secara online dan offline sesuai cakupan layanan.`,
    image: "program-LPS-TKA-desktop-optimized.webp",
  },
  osn: {
    path: "/les-privat-osn-terbaik",
    name: "Les Privat Olimpiade Sains Nasional (OSN)",
    title: "Bimbel & Les Privat OSN Online dan Offline",
    description: "Persiapan Olimpiade Sains Nasional (OSN) bagi siswa SD, SMP, SMA bersama LPS Education. Pelajari materi olimpiade dan latihan soal bersama tutor.",
    localTitle: (city) => `Les Privat OSN di ${city}`,
    localDescription: (city) => `Les privat OSN di ${city} untuk siswa SD, SMP, dan SMA. Persiapan olimpiade Matematika, IPA, IPS, dan bidang sains lainnya bersama tutor LPS Education.`,
    image: "program-LPS-OLIMPIADE.webp",
  },
};

export const PROGRAM_PATHS = Object.fromEntries(
  Object.entries(programs).map(([key, value]) => [key, value.path]),
);

const staticPages = {
  "/": ["Bimbel Masuk PTN & Les Privat Online Offline", "Bimbel persiapan UTBK SNBT, Kedokteran, SIMAK UI, OSN, CPNS, TKA dan les privat berbagai jenjang. Belajar online atau guru ke rumah sesuai area layanan.", "WebPage", "Beranda"],
  "/links": ["Informasi Program dan Kontak", "Temukan program les privat, bimbel persiapan ujian, serta kontak konsultasi LPS Education dalam satu halaman.", "CollectionPage", "Informasi Program"],
  "/blog": ["Blog Pendidikan & Tips Belajar", "Baca artikel LPS Education seputar persiapan UTBK SNBT, TKA, OSN, SIMAK UI, CPNS, dan berbagai tips belajar.", "CollectionPage", "Blog"],
  "/about-us": ["Tentang LPS Education", "Kenali LPS Education, sejarah, visi misi, dan layanan bimbingan belajar serta les privat untuk berbagai jenjang pendidikan.", "AboutPage", "Tentang Kami"],
  "/testimoni-lps": ["Testimoni Siswa dan Orang Tua", "Lihat pengalaman siswa dan orang tua dalam mengikuti program bimbingan belajar serta les privat bersama LPS Education.", "CollectionPage", "Testimoni"],
  "/success-stories-lps": ["Success Story Alumni", "Temukan kisah alumni LPS Education dalam mempersiapkan studi dan mencapai tujuan akademik mereka.", "CollectionPage", "Success Story"],
  "/list-siswa-lps": ["Daftar Alumni LPS Education", "Lihat daftar alumni, asal sekolah, serta jurusan dan perguruan tinggi tujuan siswa LPS Education.", "CollectionPage", "Alumni"],
};
export const STATIC_PAGE_PATHS = Object.keys(staticPages);

export function formatRegion(slug) {
  return slug.toLowerCase().split("-").filter(Boolean).map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1),
  ).join(" ");
}

function organization() {
  return { "@type": "EducationalOrganization", "@id": ORG, name: SITE_NAME, url: HOME, logo: LOGO };
}

function website() {
  return { "@type": "WebSite", "@id": WEBSITE, url: HOME, name: SITE_NAME, inLanguage: "id-ID", publisher: { "@id": ORG } };
}

function breadcrumb(url, items) {
  return {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
    itemListElement: items.map(([name, item], index) => ({
      "@type": "ListItem", position: index + 1, name, item,
    })),
  };
}

function webPage(url, title, description, type = "WebPage", hasBreadcrumb = false) {
  return {
    "@type": type, "@id": url + "#webpage", url, name: title, description,
    inLanguage: "id-ID", isPartOf: { "@id": WEBSITE }, publisher: { "@id": ORG },
    ...(hasBreadcrumb ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
  };
}

function metadata(title, description, canonical, image, graph, type = "website") {
  return { title, description, canonical, image, type, schema: { "@context": "https://schema.org", "@graph": graph } };
}

// Dynamic routes are gated by KnownRoute (SEO2) before this is called.
export function buildProgramMetadata(key, slug) {
  const program = programs[key];
  if (!program) throw new Error("Unknown SEO program: " + key);
  if (slug !== undefined && (typeof slug !== "string" || !/^[A-Za-z0-9_-]+$/.test(slug))) {
    throw new Error("Invalid region slug");
  }
  const local = slug !== undefined;
  const city = local ? formatRegion(slug) : "";
  const mainUrl = SITE_URL + program.path;
  const canonical = local ? mainUrl + "-di/" + encodeURIComponent(slug.toLowerCase()) : mainUrl;
  const title = (local ? program.localTitle(city) : program.title) + " | " + SITE_NAME;
  const description = local ? program.localDescription(city) : program.description;
  const name = program.name + (local ? " di " + city : "");
  const items = [["Beranda", HOME], [program.name, mainUrl]];
  if (local) items.push([name, canonical]);
  return metadata(title, description, canonical, SITE_URL + "/images/program/" + program.image, [
    organization(), website(), breadcrumb(canonical, items),
    { ...webPage(canonical, title, description, "WebPage", true), mainEntity: { "@id": canonical + "#service" } },
    {
      "@type": "Service", "@id": canonical + "#service", url: canonical,
      name, serviceType: program.name, description, provider: { "@id": ORG },
      areaServed: local ? { "@type": "Place", name: city } : { "@type": "Country", name: "Indonesia" },
    },
  ]);
}

export function buildStaticMetadata(path) {
  const page = staticPages[path];
  if (!page) throw new Error("Unknown static SEO path: " + path);
  const [label, description, type, crumb] = page;
  // Do not append the site name a second time.
  const title = label.includes(SITE_NAME) ? label : label + " | " + SITE_NAME;
  const canonical = SITE_URL + path;
  const isHome = path === "/";
  return metadata(title, description, canonical, BANNER, [
    organization(), website(),
    ...(isHome ? [] : [breadcrumb(canonical, [["Beranda", HOME], [crumb, canonical]])]),
    webPage(canonical, title, description, type, !isHome),
  ]);
}

export function buildArticleMetadata(article, fallbackDescription = "") {
  const title = article.title + " | LPS Education Blog";
  const description = (article.description || fallbackDescription).trim();
  const canonical = SITE_URL + "/blog/" + encodeURIComponent(article.slug);
  const cover = (article.coverImage || "").trim();
  // Current article catalog uses local images only. Unknown/nonlocal paths use a safe local fallback.
  const image = SITE_URL + (/^\/images\/[A-Za-z0-9_./-]+\.(webp|png|jpe?g)$/i.test(cover) && !cover.includes("..")
    ? cover : "/images/no-image-article.webp");
  const author = article.author === "Admin LPS Education"
    ? { "@id": ORG } : { "@type": "Person", name: article.author };
  const category = article.categoriesarticle?.name;
  return metadata(title, description, canonical, image, [
    organization(), website(), breadcrumb(canonical, [["Beranda", HOME], ["Blog", SITE_URL + "/blog"], [article.title, canonical]]),
    { ...webPage(canonical, title, description, "WebPage", true), mainEntity: { "@id": canonical + "#article" } },
    {
      "@type": "BlogPosting", "@id": canonical + "#article", url: canonical,
      headline: article.title, description, image, datePublished: article.publishedAt,
      author, publisher: { "@id": ORG }, mainEntityOfPage: { "@id": canonical + "#webpage" },
      inLanguage: "id-ID", ...(category ? { articleSection: category } : {}),
    },
  ], "article");
}
