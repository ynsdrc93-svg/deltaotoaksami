import type { Lang, PartnerProfileId } from "./i18n";

type Copy = Record<Lang, string>;
const text = (tr: string, en: string): Copy => ({ tr, en });
const timeline = "https://www.opar.com/kurumsal/tarihce";
const dist = "https://distrigo.com/tr-TR/hakkimizda";
const psa = "https://www.media.stellantis.com/em-en/psa-archive/press/";
type Entry = { year: string; title: Copy; body: Copy; source: string };
const item = (year: string, title: Copy, body: Copy, source: string): Entry => ({year,title,body,source});

export const historyProfiles: Record<PartnerProfileId, {intro: Copy; website: string; links: {label:string;url:string}[]; events: Entry[]}> = {
  opar: {
    intro: text("OPAR, Tofaş bünyesinde Fiat araçları için yedek parça ve aksesuar sunar. Markanın İstanbul’da başlayan hikâyesi, Türkiye’de otomotiv satış sonrasının gelişimiyle birlikte şekillendi.", "OPAR supplies parts and accessories for Fiat vehicles as part of Tofaş. Its story began in Istanbul and grew alongside Türkiye’s automotive aftermarket."),
    website: "https://www.opar.com/",
    links: [{label:"Instagram",url:"https://www.instagram.com/opar_parcaveaksesuar/"},{label:"Facebook",url:"https://www.facebook.com/OparParcaVeAksesuar/"}],
    events: [
      item("1973", text("İstanbul’da kuruluş","Founded in Istanbul"),text("OPAR, 2 Mayıs’ta İstanbul’daki Ercan Han’da 25 kişilik bir ekiple faaliyete başladı.","OPAR began operations on 2 May with a team of 25 at Ercan Han in Istanbul."),timeline),
      item("1977", text("Pendik’e taşınma","A new base in Pendik"),text("Şirket yönetimini ve deposunu Pendik’e taşıdı. Fiat Ricambi’den ilk yedek parça ithalatını bu dönemde yaptı.","The company moved its offices and warehouse to Pendik and imported its first parts from Fiat Ricambi."),timeline),
      item("1992", text("Fiat ve Tofaş parçalarına odaklanma","A focus on Fiat and Tofaş parts"),text("Otokar ve Otoyol ürünlerinin satışını ilgili şirketlere devrederek Fiat ve Tofaş araçlarının orijinal parçalarına ve aksesuarlarına odaklandı.","OPAR handed sales of Otokar and Otoyol products back to the two companies and focused on genuine Fiat and Tofaş parts and accessories."),timeline),
      item("2001", text("Tofaş çatısı altında","Joining Tofaş"),text("Şirket birleşmesinin ardından OPAR, faaliyetlerini Tofaş Türk Otomobil Fabrikası A.Ş. bünyesinde sürdürdü.","Following a merger, OPAR continued its operations within Tofaş Türk Otomobil Fabrikası A.Ş."),timeline),
      item("2014", text("Magneti Marelli ile anlaşma","An agreement with Magneti Marelli"),text("OPAR, Magneti Marelli ile Türkiye’de yedek parça ve servis distribütörlüğü için anlaştı.","OPAR reached an agreement with Magneti Marelli covering parts and service distribution in Türkiye."),timeline),
      item("today", text("Parçadan aksesuara","Parts and accessories today"),text("OPAR’ın bugünkü ürün gamında yedek parçaların yanı sıra aksesuarlar, yağlar ve bakım kimyasalları da bulunuyor.","Alongside spare parts, OPAR’s range includes accessories, lubricants and maintenance chemicals."),"https://www.opar.com/urun-gruplari"),
    ]
  },
  distrigo: {
    intro: text("DISTRIGO, Stellantis’in otomotiv servislerine yedek parça sağlayan dağıtım ağıdır. Servisler, bu ağ üzerinden araç üreticisinin orijinal parçalarına ve farklı markalara uygun bakım ve onarım parçalarına ulaşabilir.","DISTRIGO is Stellantis’s parts distribution network for automotive repairers. It gives workshops access to vehicle manufacturers’ genuine parts and to maintenance and repair parts for multiple makes."),
    website: dist, links: [],
    events: [
      item("2016",text("DISTRIGO’nun kuruluşu","DISTRIGO launches"),text("Groupe PSA, çok markalı yedek parça dağıtımını DISTRIGO adı altında topladı. İlk uygulama Fransa, Belçika ve Lüksemburg’da başladı.","Groupe PSA introduced DISTRIGO as its multibrand parts distribution brand, starting in France, Belgium and Luxembourg."),psa+"psa-is-unveiling-distrigo-its-multi-brand-parts-distribution-brand"),
      item("2019",text("Servisler için dijital katalog","A digital catalogue for repairers"),text("DISTRIGO, servislerin farklı markaların parçalarını tek katalogda arayıp sipariş edebildiği Service Box Multi-Brand’i kullanıma sundu.","DISTRIGO rolled out Service Box Multi-Brand so repairers could look up and order parts for different makes in one online catalogue."),psa+"distrigo-rolls-out-service-box-multi-brand-its-new-online-multi-brand-spare-parts-catalogue"),
      item("2023",text("Avrupa’da genişleyen dağıtım ağı","The European network expands"),text("Stellantis, Fiat, Alfa Romeo ve Jeep’in de aralarında bulunduğu altı markanın orijinal parçalarını Avrupa’daki DISTRIGO ağına ekledi.","Stellantis expanded the European DISTRIGO network to include genuine parts for six further brands, among them Fiat, Alfa Romeo and Jeep."),"https://www.media.stellantis.com/uk-en/corporate/press/stellantis-announces-new-expanded-distrigo-parts-distribution-structure-in-europe"),
      item("today",text("Türkiye’de servislere parça tedariki","Parts supply for repairers in Türkiye"),text("DISTRIGO Türkiye, orijinal parçalarla birlikte farklı araç markalarının bakım ve onarımında kullanılan ürünleri de servislere sunuyor.","DISTRIGO Türkiye supplies repairers with genuine parts as well as maintenance and repair products for vehicles of different makes."),dist)
    ]
  }
};
