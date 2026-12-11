import { PARTS_PARTNERSHIPS } from "./parts-partnerships";

const copy = (tr: string, en: string) => ({ tr, en });
export const groupNetwork = [
  { value: "31", label: copy("İş ortağı","Business partners") },
  { value: "67", label: copy("Tedarikçi","Suppliers") },
  { value: "148", label: copy("Dağıtım noktası","Distribution points") },
] as const;

export const homePartnerships = [
  { id:"groupauto", positive:"/images/groupauto-turkiye-logo-color.webp", name:"GROUPAUTO Türkiye", negative:"/images/groupauto-turkiye-logo.webp",
    role:copy("Satın alma grubu üyeliği","Purchasing group membership"),
    summary:copy("Delta, GROUPAUTO Türkiye’nin 31 iş ortağından biri.","Delta is one of GROUPAUTO Türkiye’s 31 business partners."),
    rollover:copy("GROUPAUTO Türkiye ağı 67 tedarikçi ve 148 dağıtım noktasını bir araya getiriyor.","The Turkish network brings together 67 suppliers and 148 distribution points.") },
  { id:"opar", positive:"/images/opar-logo.svg", name:"OPAR", negative:"/images/opar-logo-white.svg",
    role:copy("OPAR Ege Bölge Bayiliği","OPAR Aegean regional dealership"),
    summary:copy("Fiat araçları için OPAR yedek parçalarının Ege Bölgesi’ndeki bayisiyiz.","We are OPAR’s Aegean regional dealer for Fiat spare parts."),
    rollover:copy("Ege Bölgesi’ndeki müşterilerimizin OPAR siparişlerini Kemalpaşa’dan sevk ediyoruz.","Our OPAR orders for customers across the Aegean region ship from Kemalpaşa.") },
  { id:"distrigo", positive:"/images/distrigo-wordmark.svg", name:"DISTRIGO", negative:"/images/distrigo-wordmark.svg",
    role:copy("Stellantis Ege Bölge Bayiliği","Stellantis Aegean regional dealership"),
    summary:PARTS_PARTNERSHIPS[1].home,
    rollover:copy("DISTRIGO, Stellantis’in yedek parça dağıtım ağı. Ege’deki siparişler İzmir Dağıtım Merkezimizden çıkıyor.","DISTRIGO is Stellantis’s parts distribution network. Aegean orders ship from our İzmir Distribution Center.") },
] as const;
