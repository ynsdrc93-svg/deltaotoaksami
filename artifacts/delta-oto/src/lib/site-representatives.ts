import { representatives, type Representative } from "./representatives";
import { addedCopy, useOverrides, useSiteCopy } from "./site-content";

export const representativeDefaults = Object.fromEntries(representatives.map(rep => [rep.id, {
  name: rep.name,
  provinces: rep.provinces.join(", "),
  phone: rep.phone,
  email: rep.email,
  channel: rep.channel,
  side: rep.side ?? "",
  general: !!rep.general,
  photoUrl: "",
  visible: true,
}]));

export const newRepresentative = {
  name: "", provinces: "", phone: "", email: "", channel: "Aftermarket", side: "",
  general: false, photoUrl: "", visible: true,
};

export function useSiteRepresentatives(): Representative[] {
  const existing = useSiteCopy("representatives", representativeDefaults);
  const added = addedCopy(useOverrides("representatives"), newRepresentative);
  return Object.entries({ ...added, ...existing }).flatMap(([id, member]) => {
    const { name, provinces, phone, email, channel, side, general, photoUrl, visible } = member;
    if (!visible || !name.trim() || !phone.trim() || !email.trim()) return [];
    const plates = new Set(provinces.split(",").map(plate => Number(plate.trim())).filter(plate => Number.isInteger(plate) && plate >= 1 && plate <= 81));
    return [{ id, name, phone, email, channel, general, photoUrl, provinces: [...plates],
      side: side === "Avrupa" || side === "Anadolu" ? side : undefined }];
  });
}
