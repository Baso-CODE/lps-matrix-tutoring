const WEBSITE_ORIGIN = "https://apps.lesprivatmasukptn.com";

export const getActiveCS = (data) => {
  if (Array.isArray(data)) return data[0] || null;
  return data || null;
};

export const normalizePhone = (value) => {
  let phone = String(value || "").replace(/\D/g, "");

  if (phone.startsWith("0")) {
    phone = `62${phone.slice(1)}`;
  } else if (phone.startsWith("8")) {
    phone = `62${phone}`;
  }

  return phone;
};

export const getCSName = (contact) => {
  return contact?.nama_cs || contact?.name || "Tim LPS Education";
};

export const getCSPhone = (contact) => {
  if (contact?.phone || contact?.nomor_hp) {
    return normalizePhone(contact.phone || contact.nomor_hp);
  }

  if (contact?.link_cta) {
    try {
      const url = new URL(contact.link_cta);
      const number =
        url.searchParams.get("phone") ||
        (url.hostname === "wa.me" ? url.pathname.slice(1) : "");

      return normalizePhone(number);
    } catch {
      return "";
    }
  }

  return "";
};

export const getSourceUrl = () => {
  if (typeof window === "undefined") return WEBSITE_ORIGIN;

  // Domain tetap milik LPS Education, tanpa query tracking.
  return `${WEBSITE_ORIGIN}${window.location.pathname}`;
};

export const buildWhatsAppMessage = (
  name,
  { message = "", sourceUrl = getSourceUrl() } = {},
) => {
  const greeting = `Halo ${name}, saya ingin konsultasi mengenai program LPS Education.`;

  return [greeting, message.trim(), `Sumber Website:\n${sourceUrl}`]
    .filter(Boolean)
    .join("\n\n");
};

export const buildWhatsAppUrl = (contact, options = {}) => {
  const activeCS = getActiveCS(contact);
  const phone = getCSPhone(activeCS);

  if (!phone) return null;

  const name = getCSName(activeCS);
  const message = buildWhatsAppMessage(name, options);

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
