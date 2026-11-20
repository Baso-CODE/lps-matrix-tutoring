import { useState } from "react";

export const FALLBACK_CS_DATA = [
  {
    id: 2,
    nama_cs: "Kak Fina",
    nomor_hp: "081311778441",
    display_order: 1,
    weight: 1,
    isDeleted: false,
  },
  {
    id: 6,
    nama_cs: "Kak Ririn",
    nomor_hp: "085774023474",
    display_order: 2,
    weight: 1,
    isDeleted: false,
  },
  {
    id: 4,
    nama_cs: "Kak Fani",
    nomor_hp: "082258689993",
    display_order: 3,
    weight: 1,
    isDeleted: false,
  },
];

export const useCSData = () => {
  const [csData] = useState(() => {
    return FALLBACK_CS_DATA.filter((cs) => !cs.isDeleted).sort(
      (a, b) => (a.display_order || 0) - (b.display_order || 0),
    );
  });

  return { csData, loading: false, error: null };
};

export default useCSData;
