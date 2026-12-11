import { ArrowLeft, Globe, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { useLocation } from "wouter";
import { SiteHeader } from "@/components/shared/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { useDocumentMeta } from "@/hooks/use-document-meta";
import { routeFor, useLang } from "@/lib/i18n";
import { PARTS_PARTNERSHIPS } from "@/lib/parts-partnerships";
import { historyProfiles } from "@/lib/partner-history";
import { groupNetwork } from "@/lib/home-partnerships";

const icons = { Website:Globe, Facebook, Instagram, YouTube:Youtube, LinkedIn:Linkedin } as const;
type Channel = {label:string; url:string};
function ProfileChannels({name, links, tr}:{name:string; links:Channel[]; tr:boolean}) {
  return <div className="profile-channels" role="group" aria-label={tr?name+" bağlantıları":name+" links"}>
    {links.map(({label,url})=>{
      const Icon = icons[label as keyof typeof icons];
      if (!Icon) return null;
      const accessibleName = name+" · "+(label==="Website"&&tr?"Web sitesi":label);
      return <a key={url} aria-label={accessibleName} title={accessibleName} href={url} target="_blank" rel="noopener noreferrer"><Icon size={19} strokeWidth={1.8} aria-hidden="true"/></a>;
    })}
  </div>;
}
const groupChannels = [
  {label:"Website",url:"https://www.groupauto.com.tr/"},
  {label:"LinkedIn",url:"https://www.linkedin.com/company/group-auto-turkey/"},
  {label:"YouTube",url:"https://www.youtube.com/@GroupautoTurkiye"},
];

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
  const photo = group ? "groupauto-concorde-2025.webp" : dist ? "izmir-distrigo-bayrak-uygulamasi.webp" : "operations-izmir-interior.webp";
  const caption = group ? (tr?"GROUPAUTO Türkiye buluşması · Kıbrıs, Ekim 2025":"GROUPAUTO Türkiye gathering · Cyprus, October 2025")
    : (tr?"İzmir Dağıtım Merkezi · Kemalpaşa":"İzmir Distribution Center · Kemalpaşa");
  useDocumentMeta(name+" | "+title+" | Delta Oto Aksamı",intro);
  return <><SiteHeader/><main className="partnership-profile">
    <div className="profile-container">
      <section className="profile-cover" data-brand={id}>
        <div>
          <img className="profile-mark" data-brand={id} src={brand?.logo??"/images/groupauto-turkiye-logo-color.webp"} alt={name}/>
          <h1>{title}</h1><p>{intro}</p>
          {brand && <a className="profile-contact" href={routeFor("contact",lang)+"#izmir-satis-ekibi"}>{tr?"İzmir ekibine ulaşın":"Contact the İzmir team"}</a>}
        </div>
        <figure><img src={"/images/"+photo} alt={group ? (tr?"Katılımcılar GROUPAUTO Türkiye sahnesinin önünde toplu fotoğrafta":"Participants gathered in front of the GROUPAUTO Türkiye stage") : (tr?(dist?"İzmir deposunun içinde Delta ve DISTRIGO bayrakları":"İzmir deposunun içinde Delta ve OPAR bayrakları"):(dist?"Delta and DISTRIGO flags inside the İzmir warehouse":"Delta and OPAR flags inside the İzmir warehouse"))}/><figcaption>{caption}</figcaption></figure>
      </section>
      {group ? <section className="profile-information">
        <h2>{tr?"Türkiye ağı":"The Turkish network"}</h2>
        <dl className="network-stats">{groupNetwork.map(s=><div key={s.value}><dt>{s.label[lang]}</dt><dd>{s.value}</dd></div>)}</dl>
        <p>{tr?"GROUPAUTO Türkiye, GROUPAUTO International’ın kurucu ortaklarından biridir. Delta bu uluslararası grupta Türkiye ağı üzerinden yer alır.":"GROUPAUTO Türkiye is a founding shareholder of GROUPAUTO International. Delta participates in the international group through its Turkish network."}</p>
        <ProfileChannels name={name} links={groupChannels} tr={tr}/>
      </section> : history && <section className="profile-information">
        <h2>{tr?(dist?"DISTRIGO ağı":"OPAR hakkında"):(dist?"The DISTRIGO network":"About OPAR")}</h2>
        <p>{history.intro[lang]}</p>
        <ProfileChannels name={name} links={[{label:"Website",url:history.website},...history.links]} tr={tr}/>
        <details className="profile-history"><summary>{tr?"Tarihçe":"History"}</summary>
          <ol>{history.events.map(e=><li key={e.year}><span>{e.year}</span><div><h3>{e.title[lang]}</h3><p>{e.body[lang]}</p></div></li>)}</ol>
        </details>
      </section>}
      <nav className="profile-return" aria-label={tr?"Geri dönüş":"Return navigation"}>
        <a href={group ? routeFor("home",lang)+"#ortakliklar" : routeFor("partners",lang)+"#orijinal-parca"}><ArrowLeft size={16} aria-hidden="true"/>{group ? (tr?"Üyelikler ve bayilikler":"Memberships and dealerships") : (tr?"Orijinal yedek parça bayilikleri":"Genuine parts dealerships")}</a>
      </nav>
    </div>
  </main><SiteFooter/></>;
}
