import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Pause, Play } from "lucide-react";
import { ParcabulScreen } from "./ParcabulScreen";
import type { Lang } from "@/lib/i18n";

type Item = {id:string; title:string; desc:string; image:string};
export function PartnerAdvantages({items,lang}:{items:Item[];lang:Lang}) {
  const tr=lang==="tr", uid=useId();
  const rail=useRef<HTMLDivElement>(null), region=useRef<HTMLElement>(null);
  const [pinned,setPinned]=useState<string|null>(null), [pointed,setPointed]=useState<string|null>(null);
  const [focused,setFocused]=useState<string|null>(null), [stopped,setStopped]=useState(false);
  const [canRotate,setCanRotate]=useState(false), [inView,setInView]=useState(false);
  const [isHovering,setIsHovering]=useState(false);
  const open=pointed??focused??pinned;

  useEffect(()=>{
    const mq=window.matchMedia("(min-width: 780px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update=()=>setCanRotate(mq.matches);
    update(); mq.addEventListener("change",update); return ()=>mq.removeEventListener("change",update);
  },[]);
  useEffect(()=>{
    if(!region.current)return;
    const observer=new IntersectionObserver(([entry])=>setInView(entry.isIntersecting),{threshold:.25});
    observer.observe(region.current);return ()=>observer.disconnect();
  },[]);
  function step(direction:number) {
    const n=rail.current;if(!n)return;
    const max=n.scrollWidth-n.clientWidth;
    if(max<2)return;
    const first=n.firstElementChild as HTMLElement|null, second=first?.nextElementSibling as HTMLElement|null;
    const delta=first&&second?second.offsetLeft-first.offsetLeft:n.clientWidth;
    const target=direction>0&&n.scrollLeft>=max-3?0:direction<0&&n.scrollLeft<=3?max:Math.max(0,Math.min(max,n.scrollLeft+direction*delta));
    n.scrollTo({left:target,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  useEffect(()=>{
    if(!canRotate||!inView||stopped||isHovering||open)return;
    const timer=window.setInterval(()=>{if(!document.hidden)step(1)},4300);
    return ()=>window.clearInterval(timer);
  },[canRotate,inView,stopped,isHovering,open]);
  const move=(d:number)=>{setStopped(true);setPinned(null);setPointed(null);setFocused(null);step(d)};
  const toggle=(id:string)=>{setPointed(null);setFocused(null);setPinned(v=>v===id?null:id)};
  return <section id="neden-delta" ref={region} className="benefit-section" aria-labelledby="supply-title" onKeyDown={e=>{if(e.key==="Escape"){setPinned(null);setPointed(null);setFocused(null)}}}>
    <header className="benefit-heading"><p>{tr?"Tedarik üstünlüğü":"Parts supply"}</p><h2 id="supply-title">{tr?"Neden Delta Oto Aksamı?":"Why Delta Oto Aksamı?"}</h2>
      <div className="benefit-figure"><strong>50+</strong><span>{tr?"yıldır":"years"}</span></div>
      <div className="benefit-sub">{tr?"Otomotiv yedek parça sektöründe":"In the automotive aftermarket"}</div>
    </header>
    <div className="benefit-tools" role="group" aria-label={tr?"Kart kontrolleri":"Card controls"}>
      {canRotate&&<button type="button" className="benefit-pause" aria-pressed={stopped} onClick={()=>setStopped(v=>!v)}>{stopped?<Play size={14}/>:<Pause size={14}/>}<span>{stopped?(tr?"Oynat":"Play"):(tr?"Duraklat":"Pause")}</span></button>}
      <button type="button" aria-label={tr?"Önceki kart":"Previous card"} onClick={()=>move(-1)}><ArrowLeft size={17}/></button>
      <button type="button" aria-label={tr?"Sonraki kart":"Next card"} onClick={()=>move(1)}><ArrowRight size={17}/></button>
    </div>
    <div ref={rail} className="benefit-rail" role="group" aria-label={tr?"Delta’nın tedarik hizmetleri":"Delta’s parts supply services"}
      onPointerEnter={e=>{if(e.pointerType==="mouse")setIsHovering(true)}} onPointerLeave={()=>{setIsHovering(false);setPointed(null)}}>
      {items.map(item=>{
        const id=uid+"-"+item.id, isOpen=open===item.id;
        return <article className="benefit-card" key={item.id} data-topic={item.id} data-open={isOpen||undefined}
          onPointerEnter={e=>{if(e.pointerType==="mouse")setPointed(item.id)}} onPointerLeave={()=>setPointed(null)}>
          <button className="benefit-trigger" type="button" aria-label={item.title} aria-expanded={isOpen} aria-controls={id}
            onClick={()=>toggle(item.id)} onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))setFocused(item.id)}} onBlur={()=>{setFocused(null);setPinned(null)}}>
            <span className="benefit-art">{item.id==="ordering"?<ParcabulScreen screen={item.image}/>:<img src={item.image} alt="" loading="lazy" decoding="async" draggable={false}/>}
              {item.id==="ordering"&&<span className="benefit-brand-tab"><img src="/images/parcabul-logo.png" alt=""/></span>}
            </span>
            <span className="benefit-title">{item.title}<ChevronDown className="benefit-caret" size={18} aria-hidden="true"/></span>
          </button>
          <div id={id} className="benefit-description" aria-hidden={!isOpen}><p>{item.desc}</p></div>
        </article>;
      })}
    </div>
  </section>;
}
