export interface Representative {
  id: string;
  name: string;
  channel: string;
  provinces: number[];
  phone: string;
  photoUrl?: string;
  email: string;
  side?: "Avrupa" | "Anadolu";
  general?: boolean;
}

export function representativesForProvince(plate: number, roster: Representative[]): Representative[] {
  const matches = roster.filter((rep) => rep.provinces.includes(plate));
  return matches.length > 0 ? matches : roster.filter(rep => rep.general);
}

export const GENERAL_CONTACT = {
  companyName: "Delta Oto Aksamı San. ve Tic. A.Ş.",
  address: "Barbaros Cd. Beyit Sk. No:17, Yukarı Dudullu / Ümraniye / İstanbul",
  phone: "0216 526 64 64",
  fax: "0216 526 33 44",
  email: "info@deltaoto.com",
};
