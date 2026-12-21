import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section
      style={{
        maxWidth: 680, margin: "0 auto", padding: "100px 24px 80px",
        textAlign: "center", minHeight: "60vh", boxSizing: "border-box",
      }}
    >
      <Helmet>
        <title>404 — Halaman tidak ditemukan | LPS Education</title>
        <meta name="robots" content="noindex, follow" />
        <meta name="description" content="Halaman yang Anda cari tidak tersedia." />
      </Helmet>
      <h1 style={{ fontSize: "clamp(32px, 7vw, 60px)", color: "#f76300", marginBottom: 12 }}>404</h1>
      <h2 style={{ fontSize: 24, marginBottom: 12 }}>Halaman tidak ditemukan</h2>
      <p style={{ lineHeight: 1.6, marginBottom: 28 }}>
        Alamat halaman mungkin salah atau sudah tidak tersedia.
        Silakan kembali ke beranda untuk melihat program LPS Education.
      </p>
      <Link to="/" style={{
        display: "inline-block", padding: "12px 24px", borderRadius: 12,
        background: "#f76300", color: "#fff", textDecoration: "none", fontWeight: 600,
      }}>Kembali ke beranda</Link>
    </section>
  );
}
