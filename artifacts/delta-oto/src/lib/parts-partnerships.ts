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
      tr: "OPAR Ege Bölge Bayisi olarak Fiat araçlar için yedek parçaları Kemalpaşa’daki İzmir Dağıtım Merkezimizden müşterilerimize ulaştırıyoruz.",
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
      tr: "İzmir Dağıtım Merkezimizden Ege Bölgesi’ne Stellantis markalarının orijinal yedek parçalarını ulaştırıyoruz.",
      en: "We distribute genuine parts for Stellantis brands across the Aegean region from our İzmir Distribution Center.",
    },
    detail: {
      tr: "Ege Bölgesi’nde Stellantis markalarının orijinal yedek parçalarını dağıtıyoruz. Siparişleri Kemalpaşa’daki İzmir Dağıtım Merkezimizden sevk ediyoruz.",
      en: "We supply genuine parts for Stellantis brands across the Aegean region. Orders ship from our İzmir Distribution Center in Kemalpaşa.",
    },
  },
] as const;
