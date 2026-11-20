import { buildWhatsAppUrl } from "../../utils/whatsappGreeting";
import "./ContactFooter.css";

const ContactFooter = () => {
  const contacts = [
    { phone: "6285774023474", label: "0857-7402-3474", name: "Kak Dita" },

    { phone: "6281311778441", label: "0813-1177-8441", name: "Kak Fina" },

    { phone: "6282134093567", label: "0821-3409-3567", name: "Kak Ulya" },
  ];

  const generateWhatsAppUrl = (phone, name) =>
    buildWhatsAppUrl(
      { phone, name },
      {
        message: "Saya ingin bertanya mengenai program belajar.\nKelas:\nMapel:\nKurikulum:\nWilayah:",
      },
    );
  return (
    <div className="contact-section">
      <h2 className="contact-heading">
        Pastikan belajarmu tertarget, dengan guru les privat yang kompeten,
        didampingi oleh tim konsultan yang berpengalaman.
      </h2>
      <p className="contact-info">
        Untuk informasi lebih lengkap, silakan hubungi:
      </p>
      <ul className="contact-list">
        {contacts.map((contact, index) => (
          <li key={index}>
            <a href={generateWhatsAppUrl(contact.phone, contact.name) || "#"} target="_blank" rel="noopener noreferrer">
              {contact.label} (CALL/WA)
            </a>
          </li>
        ))}
      </ul>
      <p className="contact-commitment">
        Komitmen kami yaitu siswa dapat meraih Jurusan sesuai Target. Kami siap
        memberikan yang Terbaik!
      </p>
    </div>
  );
};

export default ContactFooter;
