import type { Lang } from "@/lib/i18n";

export interface AgendaMedia {
  kind: "image" | "video";
  src: string;
  alt: Record<Lang, string>;
  poster?: string;
  thumbnail?: string;
  width?: number;
  height?: number;
}

export interface AgendaItem {
  media?: AgendaMedia[];
  slug: string;
  sortDate: string;
  date: Record<Lang, string>;
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  body: Record<Lang, string[]>;
  featured: boolean;
}

export const AGENDA_ITEMS: AgendaItem[] = [
  {
    slug: "stellantis-ege-bolge-bayiligi",
    sortDate: "2027-01",
    date: { tr: "Ocak 2027", en: "January 2027" },
    category: { tr: "Şirket Haberleri", en: "Company News" },
    title: { tr: "Stellantis orijinal yedek parçalarının Ege bölge bayiliğini aldık", en: "Delta secures the Stellantis genuine parts dealership for the Aegean region" },
    summary: { tr: "Ege Bölgesi’ndeki siparişleri Kemalpaşa’daki İzmir Dağıtım Merkezimizden karşılıyoruz.", en: "We serve the Aegean region from our distribution center in Kemalpaşa, İzmir." },
    body: {
      tr: ["Ocak 2027’de Stellantis orijinal yedek parçalarının Ege bölge bayiliğini aldık. OPAR bayiliğimizde olduğu gibi bölgedeki parça sevkiyatını Kemalpaşa’dan yürütüyoruz. Parça ve sipariş talepleri için İzmir satış ekibimize ulaşabilirsiniz."],
      en: ["In January 2027, we became the Aegean regional dealer for Stellantis genuine parts. As with our OPAR dealership, orders for the region ship from Kemalpaşa. Customers can contact our İzmir sales team with parts and order enquiries."],
    },
    featured: false,
  },
  {
    "slug": "izmir-dagitim-merkezi-ziyareti",
    "sortDate": "2026-12-10",
    "date": {
      "tr": "10 Aralık 2026",
      "en": "10 December 2026"
    },
    "category": {
      "tr": "Şirket Haberleri",
      "en": "Company News"
    },
    "title": {
      "tr": "İzmir Dağıtım Merkezimizde buluştuk",
      "en": "A visit to our İzmir Distribution Center"
    },
    "summary": {
      "tr": "Kemalpaşa’daki dağıtım merkezimizde misafirlerimizi ağırladık ve depo alanını birlikte gezdik.",
      "en": "We welcomed visitors to our distribution center in Kemalpaşa for a tour of the warehouse."
    },
    "body": {
      "tr": [
        "Ziyarette misafirlerimizle yedek parçaların depolandığı raf alanlarını gezdik. İzmir Dağıtım Merkezimizin girişinde ve depo içinde çekilen grup fotoğrafları ile birlikte yediğimiz yemekten bir kareyi paylaşıyoruz."
      ],
      "en": [
        "Our visitors toured the aisles where we store spare parts. The gallery brings together group photographs from the entrance and the warehouse floor, along with a moment from our shared meal."
      ]
    },
    "featured": false,
    "media": [
      {
        "kind": "image",
        "src": "/api/news/archive/izmir-ziyaret-cephe.webp",
        "thumbnail": "/api/news/archive/izmir-ziyaret-cephe-thumb.webp",
        "width": 1440,
        "height": 810,
        "alt": {
          "tr": "Katılımcılar İzmir Dağıtım Merkezi girişinde",
          "en": "Visitors at the entrance to the İzmir Distribution Center"
        }
      },
      {
        "kind": "image",
        "src": "/api/news/archive/izmir-ziyaret-depo.webp",
        "thumbnail": "/api/news/archive/izmir-ziyaret-depo-thumb.webp",
        "width": 1440,
        "height": 1080,
        "alt": {
          "tr": "Kemalpaşa’da depo rafları önünde grup fotoğrafı",
          "en": "The group in front of the warehouse racks in Kemalpaşa"
        }
      },
      {
        "kind": "image",
        "src": "/api/news/archive/izmir-ziyaret-yemek.webp",
        "thumbnail": "/api/news/archive/izmir-ziyaret-yemek-thumb.webp",
        "width": 1440,
        "height": 810,
        "alt": {
          "tr": "Ziyaret programındaki yemekten bir kare",
          "en": "Guests gathered for a meal during the visit"
        }
      }
    ]
  },
  {
    slug: "opar-ege-bolge-bayiligi",
    sortDate: "2026-04",
    date: { tr: "Nisan 2026", en: "April 2026" },
    category: { tr: "Yeni Operasyon", en: "New Operation" },
    title: {
      tr: "Opar Ege Bölge Bayiliği Süreci Başladı",
      en: "Opar Aegean Regional Dealership Process Begins",
    },
    summary: {
      tr: "Nisan 2026’da Opar Ege Bölge Bayiliği süreci başladı. Bayilik, İzmir merkezli bölgesel dağıtım ağımızı destekliyor.",
      en: "The Opar Aegean Regional Dealership process began in April 2026. The dealership supports our İzmir-based regional distribution network.",
    },
    body: {
      tr: [
        "Nisan 2026’da Opar Ege Bölge Bayiliği süreci başladı. Bayilik, İzmir merkezli bölgesel dağıtım ağımızı destekliyor.",
      ],
      en: [
        "The Opar Aegean Regional Dealership process began in April 2026. The dealership supports our İzmir-based regional distribution network.",
      ],
    },
    featured: true,
  },
  {
    slug: "dubai-o2o-tedarikci-gunleri",
    sortDate: "2025-10-09",
    date: { tr: "7–9 Ekim 2025", en: "7–9 October 2025" },
    category: { tr: "Küresel Zirve", en: "Global Summit" },
    title: {
      tr: "GROUPAUTO International Kongresi · Dubai 2025",
      en: "GROUPAUTO International Congress · Dubai 2025",
    },
    summary: {
      tr: "GROUPAUTO Türkiye, Dubai’de düzenlenen uluslararası kongrede yedek parça üreticileriyle birebir görüşmeler gerçekleştirdi.",
      en: "GROUPAUTO Türkiye met with spare parts manufacturers at the international congress in Dubai.",
    },
    body: {
      tr: [
        "7–9 Ekim 2025’te Dubai’de düzenlenen GROUPAUTO International Kongresi’nde otomotiv satış sonrası sektörünün temsilcileri bir araya geldi. GROUPAUTO Türkiye, etkinlik kapsamında uluslararası yedek parça üreticileriyle birebir görüşmeler gerçekleştirdi.",
      ],
      en: [
        "Automotive aftermarket representatives gathered for the GROUPAUTO International Congress in Dubai on 7–9 October 2025. GROUPAUTO Türkiye held one-to-one meetings with international spare parts manufacturers during the event.",
      ],
    },
    featured: false,
  },
  {
    slug: "oss-slimstock-tedarik-zinciri-paneli",
    media: [
      { kind: "image", src: "/api/news/archive/oss-slimstock-1.webp", thumbnail: "/api/news/archive/oss-slimstock-1-thumb.webp", width: 1224, height: 1530, alt: { tr: "Yelken etkinliğinde katılımcılar ve tekneler", en: "Participants and boats at the sailing event" } },
      { kind: "image", src: "/api/news/archive/oss-slimstock-2.webp", thumbnail: "/api/news/archive/oss-slimstock-2-thumb.webp", width: 1224, height: 1530, alt: { tr: "OSS ve Slimstock buluşmasından ekip ve etkinlik fotoğrafları", en: "Team and event photos from the OSS and Slimstock meeting" } },
    ],
    sortDate: "2026-09-22",
    date: { tr: "22 Eylül 2026", en: "22 September 2026" },
    category: { tr: "Sektör Buluşması", en: "Industry Event" },
    title: { tr: "OSS ve Slimstock buluşmasında yedek parça tedarik zinciri", en: "The aftermarket supply chain at the OSS and Slimstock event" },
    summary: { tr: "Genel Müdürümüz Barbaros Talha Akyıldız, Moda Deniz Kulübü’nde otomotiv satış sonrası sektörünün tedarik zincirini değerlendirdi.", en: "Our General Manager, Barbaros Talha Akyıldız, discussed the automotive aftermarket supply chain at Moda Deniz Kulübü." },
    body: { tr: ["Genel Müdürümüz Barbaros Talha Akyıldız, Moda Deniz Kulübü’nde otomotiv satış sonrası sektörünün tedarik zincirini değerlendirdi.", "OSS Derneği ve Slimstock, 18 Eylül’de üçüncü yelken buluşmasını düzenledi. Yelken eğitiminin ardından Prof. Dr. Mehmet Tanyaş’ın yönettiği panelde, tedarik zincirindeki belirsizliklerin yedek parça sektörüne etkisi ele alındı."], en: ["Our General Manager, Barbaros Talha Akyıldız, discussed the automotive aftermarket supply chain at Moda Deniz Kulübü.", "OSS and Slimstock held their third sailing event on 18 September. After the sailing programme, a panel moderated by Prof. Mehmet Tanyaş explored how supply chain uncertainty affects the spare parts sector."] },
    featured: false,
  },
  {
    slug: "bilstein-group-corteco-satis-toplantisi",
    media: [
      { kind: "video", src: "/api/news/archive/bilstein-corteco.mp4", poster: "/api/news/archive/bilstein-corteco-kapak.webp", thumbnail: "/api/news/archive/bilstein-corteco-kapak-thumb.webp", alt: { tr: "bilstein group Türkiye ve Corteco ile satış toplantısından görüntüler", en: "Highlights from the sales meeting with bilstein group Türkiye and Corteco" } },
    ],
    sortDate: "2025-11-17",
    date: { tr: "17 Kasım 2025", en: "17 November 2025" },
    category: { tr: "Satış Toplantısı", en: "Sales Meeting" },
    title: { tr: "bilstein group Türkiye ve Corteco ile satış toplantısı", en: "Sales meeting with bilstein group Türkiye and Corteco" },
    summary: { tr: "Satış ekibimiz, bilstein group Türkiye ve Corteco’nun katkılarıyla The Grand Tarabya’da bir araya geldi.", en: "Our sales team met at The Grand Tarabya with the support of bilstein group Türkiye and Corteco." },
    body: { tr: ["Satış ekibimiz, bilstein group Türkiye ve Corteco’nun katkılarıyla The Grand Tarabya’da bir araya geldi.", "Toplantıda önceki dönemde belirlenen hedeflerin sahadaki sonuçlarını değerlendirdik ve gelecek dönem için satış önceliklerimizi belirledik."], en: ["Our sales team met at The Grand Tarabya with the support of bilstein group Türkiye and Corteco.", "We reviewed field results against the targets set at the previous meeting and agreed on sales priorities for the next period."] },
    featured: false,
  },
  {
    slug: "groupauto-turkiye-30-tedarikciyle-birebir",
    media: [
      { kind: "image", src: "/api/news/archive/groupauto-tedarikci-1.webp", thumbnail: "/api/news/archive/groupauto-tedarikci-1-thumb.webp", width: 1224, height: 1530, alt: { tr: "GROUPAUTO buluşmasında katılımcılar ve sahne sunumları", en: "Attendees and stage presentations at the GROUPAUTO event" } },
      { kind: "image", src: "/api/news/archive/groupauto-tedarikci-2.webp", thumbnail: "/api/news/archive/groupauto-tedarikci-2-thumb.webp", width: 1224, height: 1530, alt: { tr: "İş ortakları ve tedarikçiler toplantı masalarında", en: "Business partners and suppliers in their meetings" } },
      { kind: "image", src: "/api/news/archive/groupauto-tedarikci-3.webp", thumbnail: "/api/news/archive/groupauto-tedarikci-3-thumb.webp", width: 1224, height: 1530, alt: { tr: "Etkinlik akşamından sahne ve grup fotoğrafları", en: "Stage and group photographs from the evening event" } },
    ],
    sortDate: "2025-10-31",
    date: { tr: "31 Ekim 2025", en: "31 October 2025" },
    category: { tr: "Tedarikçi Buluşması", en: "Supplier Meeting" },
    title: { tr: "GROUPAUTO Türkiye buluşmasında 30 tedarikçiyle birebir görüştük", en: "One-to-one meetings with 30 suppliers at GROUPAUTO Türkiye" },
    summary: { tr: "GROUPAUTO Türkiye İş Ortakları Toplantısı’nda ekibimiz, GROUPAUTO International onaylı 30 tedarikçiyle bir araya geldi.", en: "At the GROUPAUTO Türkiye Business Partners Meeting, our team met with 30 suppliers approved by GROUPAUTO International." },
    body: { tr: ["GROUPAUTO Türkiye İş Ortakları Toplantısı’nda ekibimiz, GROUPAUTO International onaylı 30 tedarikçiyle bir araya geldi.", "Birebir görüşmelerde mevcut çalışmalarımızı ele aldık ve yeni iş birliği fırsatlarını değerlendirdik. Etkinliğin programında M. Serdar Kuzuloğlu’nun dijital dönüşüm üzerine konuşması da yer aldı."], en: ["At the GROUPAUTO Türkiye Business Partners Meeting, our team met with 30 suppliers approved by GROUPAUTO International.", "The meetings gave us time to discuss ongoing work and explore new opportunities together. The programme also included a talk by M. Serdar Kuzuloğlu on digital transformation."] },
    featured: false,
  },
  {
    slug: "sapanca-groupauto-is-ortaklari-bulusmasi",
    media: [
      { kind: "image", src: "/api/news/archive/sapanca-1.webp", thumbnail: "/api/news/archive/sapanca-1-thumb.webp", width: 800, height: 533, alt: { tr: "Sapanca’da GROUPAUTO panosu önünde katılımcılar", en: "Participants in front of the GROUPAUTO backdrop in Sapanca" } },
      { kind: "image", src: "/api/news/archive/sapanca-2.webp", thumbnail: "/api/news/archive/sapanca-2-thumb.webp", width: 800, height: 533, alt: { tr: "Sapanca buluşmasında yuvarlak masa görüşmesi", en: "Roundtable discussion at the Sapanca meeting" } },
      { kind: "image", src: "/api/news/archive/sapanca-3.webp", thumbnail: "/api/news/archive/sapanca-3-thumb.webp", width: 800, height: 533, alt: { tr: "Sapanca’da genel toplantı salonu ve katılımcılar", en: "The plenary meeting room and participants in Sapanca" } },
    ],
    sortDate: "2024-02-26",
    date: { tr: "26 Şubat 2024", en: "26 February 2024" },
    category: { tr: "İş Ortakları", en: "Business Partners" },
    title: { tr: "Sapanca’da GROUPAUTO Türkiye iş ortaklarıyla buluştuk", en: "Meeting GROUPAUTO Türkiye business partners in Sapanca" },
    summary: { tr: "22–23 Şubat’ta NG Sapanca’da düzenlenen GROUPAUTO Türkiye İş Ortakları Toplantısı’na katıldık.", en: "We joined GROUPAUTO Türkiye’s Business Partners Meeting at NG Sapanca on 22–23 February." },
    body: { tr: ["22–23 Şubat’ta NG Sapanca’da düzenlenen GROUPAUTO Türkiye İş Ortakları Toplantısı’na katıldık.", "İlk gün altı stratejik tedarikçinin sunumlarını dinledik. İki günlük program boyunca etkinliğe katılan tüm tedarikçilerle birebir görüştük."], en: ["We joined GROUPAUTO Türkiye’s Business Partners Meeting at NG Sapanca on 22–23 February.", "On the first day we heard presentations from six strategic suppliers. Over the two days, our team held individual meetings with every supplier taking part."] },
    featured: false,
  },
];

export function agendaItemBySlug(slug: string): AgendaItem | undefined {
  return AGENDA_ITEMS.find((item) => item.slug === slug);
}

export function newestFirst(items: AgendaItem[]): AgendaItem[] {
  return [...items].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
}

export function latestAgendaItems(count: number): AgendaItem[] {
  return newestFirst(AGENDA_ITEMS).slice(0, count);
}
