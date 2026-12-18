import DOMPurify from "dompurify";

// Hanya format teks dasar yang boleh lewat. Script, iframe, form, style, dan
// atribut event (onclick, onerror, dll.) selalu dibuang. Link hanya boleh
// http(s), mailto, dan tel.
const ALLOWED_TAGS = [
  "a",
  "b",
  "br",
  "em",
  "i",
  "li",
  "ol",
  "p",
  "span",
  "strong",
  "u",
  "ul",
];

export const sanitizeHtml = (html) =>
  DOMPurify.sanitize(typeof html === "string" ? html : "", {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ["href"],
    ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:)/i,
  });
