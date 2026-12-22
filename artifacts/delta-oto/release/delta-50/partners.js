import { p as React, PartnerTile, strategicPartners, v as brands, m as networks, t as profile, w as spartURL } from "../assets/index-CqI7DU2r.js";
import { bearing } from "./tedarik.js?v=15";
import { A as External } from "../assets/arrow-up-right-BjSXvvxa.js";

const h = React.createElement;
const { useRef, useEffect, useState } = React;
export const isArchived = () => false;

for (const name of ["markalar", "tedarik", "partners"]) {
  const href = "/delta-50/" + name + ".css?v=29";
  if (document.querySelector('link[href="' + href + '"]')) continue;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

export function SpartRibbon({lang}) {
  const tr = lang === "tr";
  return h("section",{id:"spart",className:"spart-ribbon scroll-mt-28"},
    h("a",{href:spartURL,className:"group mx-auto flex max-w-7xl items-center justify-between"},
      h("span",{className:"bearing-holder","aria-hidden":true, dangerouslySetInnerHTML:{__html:bearing()}}),
      h("h2",null,h("img",{src:"/images/spart-logo.png",alt:"SPART",width:500,height:170}),
        h("span",null,tr ? "Delta’nın yedek parça markası" : "Delta’s own spare parts brand")),
      h("span",{className:"spart-visit"},tr ? "Ürünleri incele" : "Explore products",h(External,{size:19,"aria-hidden":true}))
    )
  );
}

const benefits = [
  ["source","operations-gebze-warehouse",
    "Tedarik güvencesi","Parçanın kaynağını kontrol ediyor, depoya girişinden sevkiyata kadar her adımı izliyoruz.",
    "Supply assurance","We verify the source of our parts and record stock movements from receipt to dispatch."],
  ["network","groupauto-concorde-2025",
    "Küresel tedarik ağı","GROUPAUTO Türkiye üyesi olarak uluslararası üreticilerle çalışırken ortak satın alma gücünden yararlanıyoruz.",
    "Global supply network","As a GROUPAUTO Türkiye member, we draw on the network’s collective buying power when sourcing parts from international manufacturers."],
  ["range","reasons/urun-cesitliligi-otomobil",
    "Ürün çeşitliliği","Kataloğumuzda 100’ü aşkın markaya ait 250.000’den fazla ürün kodu var.",
    "Product range","Our catalogue covers over 250,000 part numbers from more than 100 brands."],
  ["purchase","reasons/portfoy",
    "Tek muhatap","Farklı markaların parçalarını tek siparişte toplar, tüm süreci Delta Oto ile yürütürsünüz.",
    "One point of contact","Order parts from multiple brands together and deal directly with Delta Oto from order to dispatch."],
  ["ordering","reasons/parcabul-spart-ekran",
    "Online sipariş","Parçabul’da ürün koduyla arama yapabilir, stok ve fiyat bilgilerini görerek sipariş verebilirsiniz.",
    "Online ordering","Search by part number on Parçabul, check prices and availability, and place your order."],
  ["check","reasons/delta-koli-tek",
    "Sevk öncesi kontrol","Sevk öncesinde ürünleri kontrol ediyor, parça kodlarını ve adetleri siparişinizle karşılaştırıyoruz.",
    "Order checks","Before dispatch, we inspect the parts and check their part numbers and quantities against your order."],
  ["supply","operations-delta-van",
    "Türkiye geneli dağıtım","İstanbul ve İzmir’deki depolarımızdan Türkiye’nin 81 iline yedek parça gönderiyoruz.",
    "Nationwide delivery","We ship parts from our warehouses in Istanbul and Izmir to all 81 provinces of Türkiye."]
];
function Why({lang,CardRail}) {
  const tr = lang === "tr";
  const items = benefits.map(([id,src,title,desc,enTitle,enDesc])=>({
    id,image:"/images/"+src+".webp",title:tr?title:enTitle,desc:tr?desc:enDesc
  }));
  const intro = h("header",{className:"why-intro"},
    h("div",{className:"why-text"},
      h("p",{className:"why-label"},tr?"Tedarik üstünlüğü":"Parts supply"),
      h("h2",{id:"supply-title"},tr?"Neden Delta Oto Aksamı?":"Why Delta Oto Aksamı?")));
  return h(CardRail,{items,lang,intro});
}

const catalogue = brands.filter(b=>!["opar","spart","distrigo"].includes(b.slug));
const normalize = s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("ı","i").replace(/[^a-z0-9]/g,"");
const options = [
  {slug:"groupauto",name:"GROUPAUTO Türkiye",logo:"/images/groupauto-turkiye-logo-color.webp"},
  ...networks.map(n=>({name:n.name,slug:n.id,logo:n.logo})),
  ...catalogue.map(b=>({name:b.name,slug:b.slug,logo:b.hasVerifiedLogo?`/images/brands/${b.slug}.${b.logoFormat??"png"}`:null})),
  {slug:"spart",name:"SPART",logo:"/images/spart-logo.png"}
].map(item=>({...item,key:normalize(item.name)}));

// The two headlamps and the timeline occupy the full 3:1 frame.
function AnniversaryFilm({lang}) {
  const film = useRef(null);
  const tr = lang === "tr";
  const title = tr ? "Delta Oto Aksamı 50. yıl filmi" : "Delta Oto Aksamı 50th anniversary film";
  useEffect(() => {
    const v = film.current;
    // Restore the opening shot when the browser restores an earlier page from memory.
    const onPageShow = event => {
      if (!event.persisted) return;
      v.currentTime = 0;
      v.play().catch(()=>{});
    };
    v.defaultMuted = true;
    v.muted = true;
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  },[lang]);
  return h("figure",{id:"delta-50-yil",className:"partners-film"},
    h("video",{key:lang,ref:film,autoPlay:true,muted:true,loop:true,playsInline:true,preload:"auto",
      controls:false,disablePictureInPicture:true,disableRemotePlayback:true,
      width:1920,height:640,"aria-label":title,"aria-describedby":"partners-film-caption"},
      h("source",{media:"(max-width: 760px)",src:tr?"/media/v35/partners-mobile.mp4":"/media/v35/partners-en-mobile.mp4",type:"video/mp4"}),
      h("source",{src:tr?"/media/v33/partners.mp4":"/media/v35/partners-en.mp4",type:"video/mp4"})),
    h("figcaption",{className:"sr-only",id:"partners-film-caption"},tr?
      "1976’dan 2026’ya değişen otomobil farları ve araçlar, Delta Oto Aksamı’nın yedek parça sektöründeki 50 yılını anlatıyor. 1976’da yanan ışık, bugün hâlâ yolunuzu aydınlatıyor. 50+ Yıldır Dünyanın Parçası Aynı Çatı Altında." :
      "Headlamps and cars from 1976 and 2026 illustrate Delta Oto Aksamı’s 50 years in the automotive aftermarket. The light we lit in 1976 still guides your way. 50+ Years. Parts from Around the World Under One Roof."));
}

// Use the visible viewport, which can shrink independently of the page on mobile.
function useResultPlacement(field,active) {
  const list=useRef(null);
  React.useLayoutEffect(()=>{
    if(!active)return;
    const viewport=window.visualViewport;
    const menu=list.current;
    function place(){
      const box=field.current.getBoundingClientRect();
      const top=viewport?.offsetTop||0;
      const header=document.querySelector(".partners-12 > header");
      const above=box.top-Math.max(top,header?.getBoundingClientRect().bottom||0)-14;
      const below=top+(viewport?.height||window.innerHeight)-box.bottom-14;
      const up=below<268&&above>below;
      menu.toggleAttribute("data-above",up);
      menu.style.setProperty("--room",Math.max(54,up?above:below)+"px");
    }
    place();
    const targets=[window,viewport].filter(Boolean);
    for(const target of targets){
      target.addEventListener("resize",place);
      target.addEventListener("scroll",place,{passive:true});
    }
    return ()=>{
      for(const target of targets){
        target.removeEventListener("resize",place);
        target.removeEventListener("scroll",place);
      }
    };
  },[active,field]);
  return list;
}

function BrandSearch({lang}) {
  const tr = lang==="tr";
  const [query,setQuery]=useState("");
  const [selected,select]=useState(-1);
  const [editing,setEditing]=useState(false);
  const field=useRef(null);
  const restoreAfterDialog=useRef(false);
  useEffect(()=>{
    // The native dialog may already be detached when its close event fires.
    const watch=new MutationObserver(records=>{
      if(!restoreAfterDialog.current)return;
      for(const change of records){
        for(const node of change.removedNodes){
          if(node.matches?.("dialog")||node.querySelector?.("dialog")){
            restoreAfterDialog.current=false;
            requestAnimationFrame(()=>field.current?.focus({preventScroll:true}));
            return;
          }
        }
      }
    });
    watch.observe(document.body,{childList:true,subtree:true});
    return ()=>watch.disconnect();
  },[]);
  const term=normalize(query);
  const matches=term?options.filter(item=>item.key.includes(term))
    .sort((a,b)=>Number(b.key.startsWith(term))-Number(a.key.startsWith(term))||a.name.localeCompare(b.name,lang)):[];
  const open=!!query.trim()&&editing;
  const results=useResultPlacement(field,open);
  const label=tr?"Marka ara":"Search brands";
  function activate(item) {
    if(!item)return;
    setEditing(false);
    setQuery("");
    select(-1);
    if(item.slug==="spart") return location.assign(spartURL);
    if(item.slug==="groupauto" || networks.some(n=>n.id===item.slug))return location.assign(profile(item.slug,lang));
    const btn=[...document.querySelectorAll("#tedarikci-markalar button.do-card")].find(n=>n.title===item.name);
    if(!btn)return;
    // Let the supplier dialog return focus to search after selection.
    restoreAfterDialog.current=true;
    btn.click();
  }
  const keyboard=event=>{
    if(event.key==="Escape"){
      event.preventDefault();
      setQuery("");select(-1);
      if(window.matchMedia("(max-width: 700px)").matches){setEditing(false);field.current.blur()}
      return;
    }
    if(!term||!matches.length)return;
    if(event.key==="Enter" && open){event.preventDefault();activate(matches[Math.max(0,selected)]);return;}
    if(!["ArrowDown","ArrowUp"].includes(event.key))return;
    event.preventDefault();setEditing(true);
    const next = event.key==="ArrowDown"?(selected+1)%matches.length:(selected<1?matches.length-1:selected-1);
    select(next);
    requestAnimationFrame(()=>document.getElementById("partner-choice-"+next)?.scrollIntoView({block:"nearest"}));
  };
  return h(React.Fragment,null,
    h("p",{id:"brand-search-instructions",className:"sr-only"},tr?"Ürün gruplarını incelemek için marka adıyla arayın.":"Search by brand to explore the parts we carry."),
    h("div",{className:"directory-lookup","data-editing":editing||undefined,
      onBlur:ev=>{if(!ev.currentTarget.contains(ev.relatedTarget)){setEditing(false);select(-1)}}},
      h("svg",{width:21,height:21,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round","aria-hidden":true},
        h("circle",{cx:10.5,cy:10.5,r:6.9}),h("path",{d:"m16 16 5 5"})),
      h("input",{ref:field,type:"search",role:"combobox","aria-label":label,"aria-describedby":"brand-search-instructions","aria-controls":"directory-results","aria-autocomplete":"list",
        "aria-activedescendant":open&&selected>=0?"partner-choice-"+selected:undefined,"aria-expanded":open,
        placeholder:label,autoComplete:"off",spellCheck:false,value:query,onKeyDown:keyboard,
        onFocus:()=>setEditing(true),onClick:()=>setEditing(true),enterKeyHint:"search",
        onChange:ev=>{select(-1);setQuery(ev.target.value);setEditing(true)}}),
      h("button",{type:"button",className:"directory-clear","aria-label":query?(tr?"Aramayı temizle":"Clear search"):(tr?"Aramayı kapat":"Close search"),
        onMouseDown:ev=>ev.preventDefault(),onClick:ev=>{
          if(query){setQuery("");select(-1);field.current.focus()}
          else{setEditing(false);field.current.blur();ev.currentTarget.blur()}
        }},
        h("svg",{width:17,height:17,viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round","aria-hidden":true},
          h("path",{d:"M4 4l12 12M16 4L4 16"}))),
      h("div",{ref:results,id:"directory-results",role:"listbox","aria-label":tr?"Eşleşen markalar":"Brand results",hidden:!open},
        open&&(matches.length?matches.map((item,i)=>h("div",{key:item.slug,id:"partner-choice-"+i,role:"option","aria-selected":i===selected,
          onMouseDown:ev=>ev.preventDefault(),onClick:()=>activate(item)},
          h("span",{className:"directory-mark","aria-hidden":true},item.logo&&h("img",{src:item.logo,alt:"",loading:"lazy",onError:ev=>{ev.currentTarget.hidden=true}})),
          h("span",null,item.name),
          h(External,{size:16,"aria-hidden":true}))):h("div",{className:"directory-empty",role:"presentation"},tr?"Eşleşen marka bulunamadı.":"No matching brands."))),
      h("span",{role:"status",className:"sr-only"},open?matches.length+(tr?" marka bulundu.":" results."):"")
    )
  );
}

const partnerNotes = {
  groupauto:["GROUPAUTO Türkiye aracılığıyla uluslararası parça üreticileriyle çalışıyoruz.",
    "We work with international parts manufacturers through GROUPAUTO Türkiye."],
  opar:["Tofaş’ın OPAR markalı Fiat yedek parçalarını Ege Bölgesi’ne dağıtıyoruz.",
    "We distribute OPAR parts for Fiat vehicles across the Aegean region."],
  distrigo:["Stellantis markalarının orijinal parçalarını İzmir Dağıtım Merkezimizden sevk ediyoruz.",
    "We dispatch genuine parts for Stellantis brands from our İzmir distribution centre."]
};
function Partnerships({lang}){
  const tr=lang==="tr";
  const tile=partner=>h(PartnerTile,{key:partner.id,partner,lang,detail:partnerNotes[partner.id][tr?0:1]});
  const group=(code,name,items,id)=>h("div",{className:"partner-group",id},
    h("p",{className:"channel-term"},h("strong",null,code),h("span",{lang:"en"},name)),
    h("div",{className:"membership-grid"},items.map(tile)));
  return h("section",{id:"ortakliklar","aria-labelledby":"partnership-heading"},
    h("div",{className:"strategic-inner"},
      h("h2",{id:"partnership-heading"},tr?"Stratejik İş Birliklerimiz":"Strategic Partnerships"),
      h("div",{className:"strategic-groups"},
        group("ITG","International Trading Group",strategicPartners.filter(p=>p.id==="groupauto")),
        group("OES","Original Equipment Service",strategicPartners.filter(p=>p.id!=="groupauto"),"orijinal-parca"))));
}
function ChannelDirectory({lang,BrandWall}){
  const tr=lang==="tr";
  return h("div",{id:"kanallar",className:"partner-channels"},
    h(Partnerships,{lang}),
    h("section",{id:"tedarikci-markalar","aria-labelledby":"iam-heading"},
      h("div",{className:"iam-inner"},
        h("div",{className:"channel-copy"},
          h("p",{className:"channel-term"},h("strong",null,"IAM"),tr&&h("span",{lang:"en"},"Independent Aftermarket")),
          h("h2",{id:"iam-heading"},tr?"Bağımsız Yenileme Pazarı":"Independent Aftermarket"),
          h(BrandSearch,{lang}),
          h("p",{className:"channel-explainer"},tr?
            "Parça üreticilerinin kendi markalarıyla sunduğu ürünleri dağıtıyoruz. Marka logolarından ürün gruplarına ulaşabilirsiniz.":
            "We distribute parts sold under manufacturers’ own brands. Select a logo to see the product groups we carry.")),
        h(BrandWall,{label:tr?"Global Markalar":"Global Brands",brands:catalogue.filter(b=>b.origin==="global")}),
        h(BrandWall,{label:tr?"Yerli Markalar":"Turkish Brands",brands:catalogue.filter(b=>b.origin==="yerli")})
      )));
}

export function Partners({lang,Header,Footer,CardRail,BrandWall,catalog,orderPanel}){
  return h("div",{className:"do-site bg-white min-h-screen directory-study partners-12"},
    h(Header),
    h("main",null,
      h("h1",{id:"directory-title",className:"sr-only"},lang==="tr"?"İş Ortaklarımız":"Our Partners"),
      h(AnniversaryFilm,{lang}),
      h(ChannelDirectory,{lang,BrandWall}),
      h("div",{id:"urun-gruplari",className:"product-families"},catalog),
      h("div",{className:"brand-ribbons"},h(SpartRibbon,{lang}),orderPanel),
      h(Why,{lang,CardRail})
    ),
    h(Footer));
}
