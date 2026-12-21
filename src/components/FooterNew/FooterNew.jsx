import useCSData from "../../hooks/useCSData";
import useRotatingCS from "../../hooks/useRotatingCS";
import { buildWhatsAppUrl } from "../../utils/whatsappGreeting";
import "./FooterNew.css";

const FooterNew = () => {
  const { csData } = useCSData();
  const { selectedCS, rotateToNext } = useRotatingCS(csData);

  const fallbackCS = {
    nama_cs: "Kak Fina",
    phone: "6281311778441",
  };

  const activeCS = selectedCS || fallbackCS;

  // Data admin untuk daftar kontak
  const admins = [
    {
      name: "Kak Fani",
      phone: "6282258689993",
    },
    {
      name: "Kak Ririn",
      phone: "6285774023474",
    },
    {
      name: "Kak Fina",
      phone: "6281311778441",
    },
  ];

  // ========================================
  // WHATSAPP URL GENERATOR
  // ========================================

  const generateWhatsAppUrl = (phone, name) => {
    return buildWhatsAppUrl(
      { phone, name },
      {
        message:
          "Saya ingin bertanya mengenai program belajar.\n\nKelas:\nMapel:\nKurikulum:\nWilayah:",
      },
    );
  };

  // URL untuk banner WhatsApp dengan rotasi CS
  const bannerWhatsAppUrl = buildWhatsAppUrl(activeCS);

  const handleBannerClick = () => {
    // Rotasi untuk klik berikutnya
    rotateToNext();
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="container-footer">
      <div className="new-footer">
        <div className="new-footer-section">
          <h2>Our Office</h2>
          <h3>
            Bimbel Masuk FK, PTN, Kedinasan Akademik SD SMP SMA TKA Mahasiswa
            Olimpiade LPDP & CPNS
          </h3>
          <ul>
            <li>- Guru Kerumah</li>
            <li>- Privat Online</li>
            <li>- Supercamp Masuk FK & PTN</li>
          </ul>
          <br />

          <h3>OFFICE</h3>
          <p className="new-footer-section-alamat">
            Jl. Akses UI No.165, Tugu, Kec. Cimanggis, Kota Depok, Jawa Barat
          </p>

          <h3>Jam kunjugan visit:</h3>
          <p className="new-footer-section-alamat">
            Senin sd Jumat: 09.00 – 16.00 WIB
            <br />
            Sabtu: 09.00 – 13.00 WIB
          </p>
          <br />

          <h3>Hubungi Kami:</h3>
          <ul>
            {admins.map((admin, index) => (
              <li key={index}>
                <a
                  href={generateWhatsAppUrl(admin.phone, admin.name) || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-link"
                  aria-label={`Hubungi ${admin.name} melalui WhatsApp`}
                  title={`Hubungi ${admin.name}`}>
                  <span className="admin-name">{admin.name}:</span>{" "}
                  {admin.phone}
                </a>
              </li>
            ))}
          </ul>

          <h3>Layanan Call dan Pesan WhatsApp buka 24 jam setiap hari</h3>
        </div>

        <div className="new-footer-section">
          <h2>Company Profile</h2>
          <p className="new-footer-section-description">
            LPS Education (ONLINE & OFFLINE) adalah Bimbel Peningkatan Prestasi
            Akademik Sekolah dan Persiapan Masuk PTN Favorit (UI ITB UGM IPB
            Unpad & PTN terbaik lainnya) Kelas Regular dan KKI/IUP. Didirikan
            oleh Alumni Universitas Indonesia yang telah berpengalaman lebih
            dari 15 tahun dalam layanan bimbel, les privat dan kerjasama
            homeschooling.
          </p>
          <p className="new-footer-section-description">
            Program belajar didesain secara sistematis, terstruktur, terukur dan
            teruji. Pembelajaran Tematik berdasar Statistik Soal yang diujikan.
            Kami siap membantu meraih Prestasi Akademik dan Sukes Masuk PTN
            Favorit.
          </p>
          <p className="new-footer-section-description">
            Kami juga memiliki Program Unggulan seperti Les Privat Akademik SD,
            SMP, SMA, TKA, Privat Mahasiswa, TOEFL/IELTS, CPNS, Kedinasan, dan
            Les Privat Olimpiade (Nasional/Internasional). Pastikan pilih
            partner terbaik untuk kesuksesan dan masa depanmu.
          </p>
        </div>

        <div className="new-footer-section">
          <h2>Navigation</h2>
          <ul className="footer-nav">
            <li>
              <a href="/">Homepage</a>
            </li>
            <li>
              <span>Company Profile</span>
              <ul>
                <li>
                  <a href="/about-us">About Us</a>
                </li>
                <li>
                  <a href="/list-siswa-lps">Daftar Alumni</a>
                </li>
              </ul>
            </li>
            <li>
              <span>Our Program</span>
              <ul>
                <li>
                  <a href="https://supercampmatrix.co.id/">
                    Bimbel Karantina Masuk PTN
                  </a>
                </li>
                <li>
                  <a href="/bimbel-persiapan-masuk-ui-kki-terbaik">
                    Les Privat SIMAK UI dan KKI
                  </a>
                </li>
                <li>
                  <a href="/les-privat-utbk-terbaik">
                    Les Privat UTBK & SNBT
                  </a>
                </li>
                <li>
                  <a href="/les-privat-sd-smp-sma-terbaik">
                    Les Privat SD SMP SMA
                  </a>
                </li>
                <li>
                  <a href="/les-privat-osn-terbaik">Les Privat OSN, ISO, IMO</a>
                </li>
                <li>
                  <a href="/les-privat-pascasarjana-terbaik">
                    Les Privat Pascasarjana
                  </a>
                </li>
                <li>
                  <a href="/bimbel-persiapan-cpns-terbaik">
                    Les Privat CPNS dan Kedinasan
                  </a>
                </li>
                <li>
                  <a href="/les-privat-mahasiswa-terbaik">
                    Les Privat Mahasiswa
                  </a>
                </li>
                <li>
                  <a href="/les-privat-tes-kemampuan-akademik">Bimbel TKA</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="https://lesprivatsbmptn.com/contact-us/">Contact Us</a>
            </li>
            <li>
              <a href="/testimoni-lps">Testimoni</a>
            </li>
            <li><a href="/success-stories-lps">Success Story</a></li>
            <li><a href="/blog">Blog Pendidikan</a></li>
            <li><a href="/links">Informasi Program dan Kontak</a></li>
          </ul>
        </div>

        {/* ========================================
            CHAT US NOW - ROTATING CS
        ======================================== */}

        <div className="new-footer-section">
          <h2>Chat Us Now</h2>

          <a
            href={bannerWhatsAppUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleBannerClick}
            title={`Hubungi ${activeCS.nama_cs || activeCS.name || "CS"}`}
            aria-label={`Konsultasi WhatsApp dengan ${
              activeCS.nama_cs || activeCS.name || "CS"
            }`}>
            <img
              loading="lazy"
              src="/images/banner-optimized.webp"
              alt="Bimbel Karantina Masuk PTN dan Program Les Privat terbaik untuk UTBK, SIMAK UI, KKI, dan semua jenjang pendidikan."
              className="member-logo-footer-matrix"
              width={480}
              height={480}
            />
          </a>
        </div>
      </div>

      {/* Bagian Copyright */}
      <div className="new-footer-copyright">
        <p>&copy; {currentYear} LPS Education. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default FooterNew;
