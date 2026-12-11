import { useLocation } from "wouter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { routeFor, useLang } from "@/lib/i18n";
import { PARTS_PARTNERSHIPS } from "@/lib/parts-partnerships";
import { historyProfiles } from "@/lib/partner-history";
import { groupNetwork } from "@/lib/home-partnerships";

export default function PartnerHistoryPage() {
  const [path] = useLocation(), lang = useLang(), tr = lang === "tr";
  const id = path.replace(/\/+$/,"").split("/").pop();
  const group = id === "groupauto", dist = id === "distrigo";
  const brand = group ? null : PARTS_PARTNERSHIPS[dist ? 1 : 0];
  const history = brand ? historyProfiles[brand.id] : null;
  const name = brand?.name ?? "GROUPAUTO Türkiye";
  const title = group ? (tr?"Bağımsız dağıtıcıların satın alma ağı":"Purchasing network for independent distributors")
    : dist ? (tr?"Stellantis Ege Bölge Bayiliği":"Stellantis Aegean regional dealership")
    : (tr?"Ege Bölge Bayiliği":"Aegean regional dealership");
  const intro = brand?.detail[lang] ?? (tr?"Delta Oto Aksamı, GROUPAUTO Türkiye’nin 31 iş ortağından biridir. Grup, bağımsız yedek parça dağıtıcılarının satın alma gücünü bir araya getirir.":"Delta Oto Aksamı is one of GROUPAUTO Türkiye’s 31 business partners. The group pools the purchasing power of independent parts distributors.");
  const photo = group ? "groupauto-sapanca-toplantisi.webp" : dist ? "operations-izmir-facade.webp" : "operations-izmir-interior.webp";
  const caption = group ? (tr?"GROUPAUTO Türkiye İş Ortakları Toplantısı · Sapanca, 2024":"GROUPAUTO Türkiye Business Partners Meeting · Sapanca, 2024")
    : (tr?"İzmir Dağıtım Merkezi · Kemalpaşa":"İzmir Distribution Center · Kemalpaşa");
  useDocumentMeta(name+" | "+title+" | Delta Oto Aksamı",intro);
  return <><SiteHeader/><main className="partnership-profile">
    <div className="profile-container">
      <nav className="profile-nav" aria-label={tr?"Sayfa yolu":"Breadcrumb"}>
        <a href={group ? routeFor("home",lang)+"#ortakliklar" : routeFor("partners",lang)+"#orijinal-parca"}>{group ? (tr?"Üyelikler ve bayilikler":"Memberships and dealerships") : (tr?"İş Ortaklarımız":"Our Partners")}</a>
      </nav>
      <section className="profile-cover">
        <div>
          <img className="profile-mark" data-brand={id} src={brand?.logo??"/images/groupauto-turkiye-logo-color.webp"} alt={name}/>
          <h1>{title}</h1><p>{intro}</p>
          {brand && <a className="profile-contact" href={routeFor("contact",lang)+"#izmir-satis-ekibi"}>{tr?"İzmir ekibine ulaşın":"Contact the İzmir team"}</a>}
        </div>
        <figure><img src={"/images/"+photo} alt={caption}/><figcaption>{caption}</figcaption></figure>
      </section>
      {group ? <section className="profile-information">
        <h2>{tr?"Türkiye ağı":"The Turkish network"}</h2>
        <dl className="network-stats">{groupNetwork.map(s=><div key={s.value}><dt>{s.label[lang]}</dt><dd>{s.value}</dd></div>)}</dl>
        <p>{tr?"GROUPAUTO Türkiye, GROUPAUTO International’ın kurucu ortaklarından biridir. Delta bu uluslararası grupta Türkiye ağı üzerinden yer alır.":"GROUPAUTO Türkiye is a founding shareholder of GROUPAUTO International. Delta participates in the international group through its Turkish network."}</p>
        <a href="https://www.groupauto.com.tr/" target="_blank" rel="noopener noreferrer">{tr?"GROUPAUTO Türkiye web sitesi":"GROUPAUTO Türkiye website"}</a>
      </section> : history && <section className="profile-information">
        <h2>{tr?(dist?"DISTRIGO ağı":"OPAR hakkında"):(dist?"The DISTRIGO network":"About OPAR")}</h2>
        <p>{history.intro[lang]}</p>
        <div className="profile-links">{[{label:tr?"Web sitesi":"Website",url:history.website},...history.links].map(l=><a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</div>
        <details className="profile-history"><summary>{tr?"Tarihçe":"History"}</summary>
          <ol>{history.events.map(e=><li key={e.year}><span>{e.year}</span><div><h3>{e.title[lang]}</h3><p>{e.body[lang]}</p></div></li>)}</ol>
        </details>
      </section>}
    </div>
  </main><SiteFooter/></>;
}
