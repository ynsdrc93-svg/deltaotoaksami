// Corporate descriptions follow Tofaş "Hizmetlerimiz / Opar" and DISTRIGO Türkiye "Hakkımızda".
// Delta's regional role is intentionally described separately from each brand's identity.
export const PARTS_PARTNERSHIPS = [
  {
    id: "opar",
    logo: "/images/opar-logo.svg",
    name: "OPAR",
    imageClass: "h-9 w-auto",
    identity: { tr: "Tofaş’ın Yedek Parça Markası", en: "Tofaş’s Spare Parts Brand" },
    home: {
      tr: "OPAR Ege Bölge Bayisi olarak Fiat araçların yedek parçalarını İzmir’den dağıtıyoruz.",
      en: "As OPAR’s Aegean regional dealer, we distribute spare parts for Fiat vehicles from İzmir.",
    },
    detail: {
      tr: "Fiat araçları için OPAR yedek parçalarını Ege Bölgesi’ne dağıtıyoruz. Siparişleri Kemalpaşa’daki İzmir Dağıtım Merkezimizde hazırlıyoruz.",
      en: "As OPAR’s Aegean regional dealer, we supply spare parts for Fiat vehicles from our İzmir Distribution Center in Kemalpaşa.",
    },
  },
  {
    id: "distrigo",
    logo: "/images/distrigo-wordmark.svg",
    name: "DISTRIGO",
    imageClass: "h-9 w-auto",
    identity: { tr: "Stellantis’in Çok Markalı Yedek Parça Dağıtım Ağı", en: "Stellantis’s Multibrand Parts Distribution Network" },
    home: {
      tr: "Ocak 2027’de Stellantis orijinal yedek parçalarının Ege bölge bayiliğini aldık.",
      en: "In January 2027, we became the Aegean regional dealer for Stellantis genuine parts.",
    },
    detail: {
      tr: "Ocak 2027’de Stellantis orijinal yedek parçalarının Ege bölge bayiliğini aldık. Bölgedeki siparişleri İzmir’in Kemalpaşa ilçesindeki dağıtım merkezimizden sevk ediyoruz.",
      en: "In January 2027, we became the Aegean regional dealer for Stellantis genuine parts. We dispatch orders for the region from Kemalpaşa, İzmir.",
    },
  },
] as const;
