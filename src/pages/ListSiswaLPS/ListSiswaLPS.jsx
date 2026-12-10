import { ArrowDownUp, GraduationCap, Search, SearchX, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { dataSiswa } from "../../helpers/listSiswa";
import "./ListSiswaLPS.css";

const ListSiswaLPS = () => {
  const [search, setSearch] = useState("");
  const tableRef = useRef(null);
  const searchRef = useRef(null);

  const filteredStudents = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return dataSiswa;

    return dataSiswa.filter((student) => {
      const searchableText = [student.name, student.school, student.major]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(keyword);
    });
  }, [search]);

  const handleSearch = (event) => {
    setSearch(event.target.value);

    // Kembalikan posisi scroll ketika melakukan pencarian.
    tableRef.current?.scrollTo({
      top: 0,
      left: 0,
    });
  };

  const clearSearch = () => {
    setSearch("");

    tableRef.current?.scrollTo({
      top: 0,
      left: 0,
    });

    searchRef.current?.focus();
  };

  return (
    <section
      className="parent-table-student"
      aria-labelledby="lps-alumni-title">
      {/* SECTION HEADING */}
      <div className="lps-alumni-heading">
        <span className="lps-alumni-eyebrow">JEJAK PRESTASI ALUMNI</span>

        <h2 id="lps-alumni-title" className="main-title-list-student">
          Alumni LPS Education
        </h2>

        <p className="child-title-list-student">
          Terbukti membantu siswa lolos Kedokteran dan PTN Favorit, Sekarang
          saatnya untuk Kamu!
        </p>
      </div>

      {/* LIQUID GLASS TABLE CONTAINER */}
      <div className="lps-alumni-glass-card">
        {/* SEARCH BAR */}
        <div className="lps-alumni-toolbar">
          <div className="lps-alumni-search">
            <Search
              size={19}
              strokeWidth={2}
              className="lps-alumni-search-icon"
              aria-hidden="true"
            />

            <input
              ref={searchRef}
              type="search"
              value={search}
              onChange={handleSearch}
              placeholder="Cari nama, sekolah, jurusan atau PTN..."
              className="lps-alumni-search-input"
              aria-label="Cari data alumni LPS Education"
              autoComplete="off"
            />

            {search && (
              <button
                type="button"
                className="lps-alumni-clear-search"
                onClick={clearSearch}
                aria-label="Hapus pencarian">
                <X size={17} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        {/* INFORMASI JUMLAH DATA */}
        <div className="lps-alumni-information">
          <p className="lps-alumni-count" aria-live="polite">
            Menampilkan <strong>{filteredStudents.length}</strong> dari{" "}
            <strong>{dataSiswa.length}</strong> data alumni
          </p>

          <div className="lps-alumni-label">
            <GraduationCap size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>Alumni LPS</span>
          </div>
        </div>

        {/* SCROLLABLE TABLE */}
        <div
          ref={tableRef}
          className="lps-alumni-table-scroll"
          tabIndex={0}
          role="region"
          aria-label="Tabel alumni LPS Education yang dapat digulir">
          <table className="student-table" aria-labelledby="lps-alumni-title">
            <thead>
              <tr>
                <th scope="col" className="title-table-name">
                  No
                </th>

                <th scope="col" className="title-table-name">
                  Nama
                </th>

                <th scope="col" className="title-table-name">
                  Asal Sekolah
                </th>

                <th scope="col" className="title-table-name">
                  Jurusan / PTN
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student, index) => (
                  <tr
                    key={`${student.name}-${student.school}-${student.major}-${index}`}>
                    <td className="lps-alumni-number">{index + 1}</td>

                    <td className="lps-alumni-name">{student.name}</td>

                    <td className="lps-alumni-school">
                      {student.school || "—"}
                    </td>

                    <td className="lps-alumni-major">{student.major || "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="lps-alumni-empty-cell">
                    <div className="lps-alumni-empty">
                      <SearchX size={38} strokeWidth={1.5} aria-hidden="true" />

                      <strong>Data alumni tidak ditemukan</strong>

                      <p>
                        Coba gunakan nama, sekolah, jurusan, atau universitas
                        lainnya.
                      </p>

                      <button
                        type="button"
                        className="lps-alumni-reset-button"
                        onClick={clearSearch}>
                        Reset Pencarian
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* SCROLL INFORMATION */}
        <div className="lps-alumni-scroll-information">
          <ArrowDownUp size={15} strokeWidth={1.8} aria-hidden="true" />

          <span>Gulir tabel untuk melihat alumni lainnya.</span>
        </div>
      </div>
    </section>
  );
};

export default ListSiswaLPS;
