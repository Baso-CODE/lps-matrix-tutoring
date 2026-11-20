import { buildWhatsAppUrl } from "../../../../../utils/whatsappGreeting";
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { getJumbotronProgram } from "../../../../../api/jumbotron/getJumbotronProgram";
import { selectContactCsData } from "../../../../../lib/features/contactCsSlice";
import { useAppSelector } from "../../../../../lib/hooks";
import "./HeadingCPNS.css";
import { useLocation } from "react-router-dom";

const HeadingCPNS = ({ lokasi }) => {
  const [jumbotron, setJumbotron] = useState(null);
  const contactData = useAppSelector(selectContactCsData);
  const finalUrl = buildWhatsAppUrl(contactData);

  const location = useLocation();
  const path = location.pathname;
  let city = lokasi || "";
  if (!city && path.includes("/di/")) {
    city = path.split("/di/")[1];
    city = city.charAt(0).toUpperCase() + city.slice(1);
  }

  const altText = `Bimbel & Les Privat CPNS bersama LPS Education${
    city ? " di " + city : ""
  }. Les Privat Datang ke Rumah & Online dengan Tutor Berpengalaman untuk Lolos Tes Seleksi CPNS.`;

  useEffect(() => {
    const fetchJumbotron = async () => {
      try {
        const result = await getJumbotronProgram("cpns");
        setJumbotron(result.data);
      } catch (error) {
        console.error("Error fetching:", error);
      }
    };
    fetchJumbotron();
  }, []);
  // const handleCTAClick = (e) => {
  //   const targetUrl = contactData?.link_cta || "https://wa.me/6285887562039";
  //   handleCTAClickLogic(targetUrl, e);
  // };
  return (
    <div className="heading-cpns-container">
      <img
        loading="lazy"
        src={jumbotron?.link_image || "/images/program/CPNS.webp"}
        alt={altText}
        className="heading-image"
      />
      <h1 className="program-simak-ui-title">
        Guru Les Privat CPNS Terbaik dan Berkompeten{" "}
        <span className="color-d2b04c-description">
          {lokasi ? `di ${lokasi}` : ""}
        </span>{" "}
        – LPS Education
      </h1>
      <p className="heading-description-cpns">
        Menjadi PNS adalah impian dari jutaan peserta Tes CPNS. Setiap tahun,
        peminatnya semakin bertambah banyak. Oleh karena itu, para peserta
        diharapkan memiliki kompetensi yang mumpuni untuk bisa tembus tes CPNS,
        utamanya pada tahap ujian akademik SKD CPNS TWK, TIU dan TKP.
      </p>
      <br />
      <p className="heading-description-bottom-cpns">
        Bagi Anda yang sedang mencari{" "}
        <span className="color-d2b04c-description">
          les privat CPNS offline
        </span>{" "}
        (guru les privat ke rumah) maupun les privat online persiapan SKD CPNS
        maka Anda saat ini berada di halaman yang tepat.{" "}
        <span className="color-d2b04c-description">LPS Education</span> memiliki
        ribuan guru les privat yang tersebar di Jabodetabek. Kami membuka dua
        program, yaitu program offline (les privat ke rumah) dan les privat
        online (belajar secara online menggunakan Zoom).
      </p>
      <br />
      <p className="heading-description-bottom-cpns">
        Guru privat CPNS kami adalah tutor – tutor terbaik di bidangnya yang
        sudah memenuhi standar dan berkompeten dalam mengajari materi soal –
        soal CPNS, mulai dari TWK, TIU dan TKP. Layanan privat yang diberikan
        berupa pembekalan materi dan latihan soal sebelum menghadapi tes
        sehingga Anda akan lebih siap dalam menghadapi tes CPNS.
      </p>
      <br />
      <p className="heading-description-bottom-cpns">
        <span className="color-d2b04c-description"> LPS Education</span> adalah
        lembaga penyedia layanan guru les privat ke rumah area Jabodetabek dan
        les privat Online untuk seluruh Indonesia. Selain program{" "}
        <span className="color-d2b04c-description">les privat CPNS</span> , kami
        memiliki banyak program unggulan lainnya seperti Les Privat Persiapan
        Masuk PTN, Kedinasan, Akpol, Akmil, Olimpiade dan Akademik Sekolah. Kami
        senantiasa memberikan layanan privat terbaik dengan pengajar berkompeten
        yang siap membantu menggali kebutuhan siswa serta arahan belajar yang
        tepat agar hasil sesuai target yang diinginkan siswa.
      </p>
      <br />
      <button
        className="btn-learn-more__sd_smp_sma"
        onClick={() => window.open(finalUrl, "_blank", "noopener,noreferrer")}>
        Konsultasi Sekarang
      </button>
    </div>
  );
};

export default HeadingCPNS;
