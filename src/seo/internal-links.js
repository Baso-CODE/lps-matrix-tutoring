import { PROGRAM_PATHS, formatRegion } from "./metadata.js";

const labels = {
  utbk: "Bimbel & Les Privat UTBK SNBT",
  cpns: "Bimbel CPNS SKD",
  simak: "Bimbel SIMAK UI & KKI",
  mahasiswa: "Les Privat Mahasiswa",
  sekolah: "Les Privat SD SMP SMA",
  pascasarjana: "Les Privat Pascasarjana",
  tka: "Bimbel & Les Privat TKA",
  osn: "Les Privat OSN & Olimpiade",
};
export const PROGRAM_LINKS = Object.entries(PROGRAM_PATHS).map(([key, path]) => ({
  key, path, label: labels[key],
}));
const related = {
  utbk: ["simak", "tka"], cpns: [],
  simak: ["utbk", "tka"], mahasiswa: ["pascasarjana"],
  sekolah: ["tka", "osn"], pascasarjana: ["mahasiswa"],
  tka: ["sekolah", "utbk"], osn: ["sekolah", "tka"],
};
// These are verified slugs in the route catalog, not physical branch claims.
export const FEATURED_REGIONS = [
  "jakarta", "depok", "bogor", "bekasi", "tangerang",
  "tangerang-selatan", "bandung", "yogyakarta", "semarang",
  "surabaya", "medan", "makassar",
];

export const ARTICLE_PROGRAM_KEYS = {
  1: "utbk", 2: "cpns", 3: "simak", 4: "mahasiswa",
  5: "sekolah", 6: "pascasarjana", 7: "osn", 8: "tka",
};

export function programContext(pathname) {
  const path = pathname.replace(/\/+$/, "").toLowerCase();
  for (const program of PROGRAM_LINKS) {
    if (path === program.path) return { ...program, slug: null };
    const prefix = program.path + "-di/";
    if (path.startsWith(prefix)) {
      let slug;
      try { slug = decodeURIComponent(path.slice(prefix.length)); }
      catch { return null; }
      if (/^[a-z0-9_-]+$/.test(slug)) return { ...program, slug };
    }
  }
  return null;
}

export function regionLink(program, slug) {
  return { path: program.path + "-di/" + encodeURIComponent(slug), label: formatRegion(slug) };
}

export function relatedPrograms(key) {
  return (related[key] || []).map(id => PROGRAM_LINKS.find(p => p.key === id)).filter(Boolean);
}

export function programForCategory(categoryId) {
  return PROGRAM_LINKS.find(p => p.key === ARTICLE_PROGRAM_KEYS[categoryId]) || null;
}

export function searchRegions(slugs, query, limit = 12) {
  const q = query.trim().toLowerCase().replace(/[\s_]+/g, "-");
  if (q.length < 2) return [];
  const normalized = s => s.toLowerCase().replace(/_/g, "-");
  const exact = [], starts = [], contains = [];
  for (const slug of slugs) {
    const s = normalized(slug);
    if (s === q) exact.push(slug);
    else if (s.startsWith(q)) starts.push(slug);
    else if (s.includes(q)) contains.push(slug);
  }
  return [...exact, ...starts, ...contains].slice(0, limit);
}
