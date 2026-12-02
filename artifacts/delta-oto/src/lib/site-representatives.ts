import type { Representative } from "./representatives";
import { addedCopy, useOverrides, useSiteCopy } from "./site-content";

export const newRepresentative = {
  name: "", provinces: "", phone: "", email: "", channel: "Aftermarket", side: "",
  general: false, photoUrl: "", visible: true,
};

export function useSiteRepresentatives(): Representative[] {
  const fields = useOverrides("representatives");
  const defaults = Object.fromEntries(Object.keys(fields ?? {}).flatMap(key => {
    const match = /^([a-z0-9-]+)\.name$/.exec(key);
    return match ? [[match[1], newRepresentative]] : [];
  }));
  const existing = useSiteCopy("representatives", defaults);
  const added = addedCopy(fields, newRepresentative);
  return Object.entries({ ...added, ...existing }).flatMap(([id, member]) => {
    const { name, provinces, phone, email, channel, side, general, photoUrl, visible } = member;
    if (!visible || !name.trim() || !phone.trim() || !email.trim()) return [];
    const plates = new Set(provinces.split(",").map(plate => Number(plate.trim())).filter(plate => Number.isInteger(plate) && plate >= 1 && plate <= 81));
    return [{ id, name, phone, email, channel, general, photoUrl, provinces: [...plates],
      side: side === "Avrupa" || side === "Anadolu" ? side : undefined }];
  });
}
