import PropTypes from "prop-types";
import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FEATURED_REGIONS, PROGRAM_LINKS, programContext, regionLink,
  relatedPrograms, searchRegions,
} from "../../seo/internal-links.js";
import "./ProgramNavigation.css";

export function HomepageProgramLinks() {
  return (
    <nav className="lps-link-panel" aria-label="Pilihan program LPS" data-seo-links="home">
      <h2>Jelajahi Program Belajar LPS Education</h2>
      <ul className="lps-link-grid">
        {PROGRAM_LINKS.map(program => (
          <li key={program.key}><Link to={program.path}>{program.label}</Link></li>
        ))}
      </ul>
    </nav>
  );
}

function RegionSearch({ program }) {
  const [query, setQuery] = useState("");
  const [slugs, setSlugs] = useState(null);
  const [error, setError] = useState(false);
  const pending = useRef(null);

  function loadCatalog() {
    if (slugs || pending.current) return;
    setError(false);
    pending.current = import("../../generated/seo-routes-data.js")
      .then(({ seoRoutes }) => {
        const group = seoRoutes.prefixGroups[program.path + "-di"];
        setSlugs(seoRoutes.regionGroups[group] || []);
      })
      .catch(() => setError(true))
      .finally(() => { pending.current = null; });
  }

  const active = query.trim().length >= 2;
  const matches = active && slugs ? searchRegions(slugs, query) : [];
  return (
    <div className="lps-region-search">
      <label htmlFor="lps-region-input">Cari nama wilayah</label>
      <input
        id="lps-region-input" type="search" value={query} autoComplete="off"
        placeholder="Contoh: Depok atau Makassar"
        onChange={event => {
          const value = event.target.value;
          setQuery(value);
          if (value.trim().length >= 2) loadCatalog();
        }}
      />
      {active && (
        <div aria-live="polite" className="lps-region-results">
          {error ? (
            <p>Daftar wilayah belum termuat. <button type="button" onClick={loadCatalog}>Coba lagi</button></p>
          ) : !slugs ? <p>Memuat daftar wilayah...</p> : matches.length ? (
            <>
              <p>Pilih hasil yang sesuai (maksimal 12). Jika nama belum tepat, perjelas pencarian.</p>
              <ul className="lps-link-grid">
                {matches.map(slug => {
                  const item = regionLink(program, slug);
                  return <li key={slug}><Link to={item.path}>{item.label}</Link></li>;
                })}
              </ul>
            </>
          ) : <p>Wilayah belum ditemukan. Konsultasikan kebutuhan belajar dengan tim LPS.</p>}
        </div>
      )}
    </div>
  );
}
RegionSearch.propTypes = { program: PropTypes.shape({ path: PropTypes.string.isRequired }).isRequired };

export default function ProgramNavigation() {
  const { pathname } = useLocation();
  const program = programContext(pathname);
  if (!program) return null;
  const related = relatedPrograms(program.key);
  return (
    <nav className="lps-link-panel" aria-label="Navigasi program dan wilayah" data-seo-links="program">
      {program.slug ? (
        <>
          <h2>Informasi program dan layanan</h2>
          <p>Belajar online tersedia sesuai kebutuhan. Untuk pertemuan tatap muka, konfirmasi cakupan dan ketersediaan tutor dengan tim LPS.</p>
          <Link className="lps-parent-link" to={program.path}>Lihat informasi lengkap {program.label}</Link>
        </>
      ) : (
        <>
          <h2>Pilih Wilayah Belajar</h2>
          <p>Cari informasi program sesuai wilayah. Layanan online dan opsi tatap muka mengikuti cakupan layanan serta ketersediaan tutor.</p>
          <ul className="lps-link-grid" aria-label="Pilihan wilayah">
            {FEATURED_REGIONS.map(slug => {
              const item = regionLink(program, slug);
              return (
                <li key={slug}>
                  <Link to={item.path} aria-label={program.label + " di " + item.label}>{item.label}</Link>
                </li>
              );
            })}
          </ul>
          <RegionSearch key={program.key} program={program} />
        </>
      )}
      {related.length > 0 && (
        <>
          <h3>Program terkait</h3>
          <ul className="lps-link-grid">
            {related.map(item => <li key={item.key}><Link to={item.path}>{item.label}</Link></li>)}
          </ul>
        </>
      )}
    </nav>
  );
}
