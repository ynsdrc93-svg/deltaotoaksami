import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { type Brand } from "@/lib/brands";
import { useLang } from "@/lib/i18n";
import { PRODUCT_CATEGORIES } from "@/lib/categories";
import { supplierDescriptions, supplierChannels } from "@/lib/supplier-profiles";

export default function SupplierDialog({ brand, trigger, onClose }: { brand: Brand; trigger: HTMLButtonElement; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lang = useLang();
  const tr = lang === "tr";
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.classList.add("supplier-profile-open");
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      document.documentElement.classList.remove("supplier-profile-open");
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);
  const categories = PRODUCT_CATEGORIES.filter(c => c.brandSlugs.includes(brand.slug));
  const channels = supplierChannels[brand.slug] || [];
  const links = [...(brand.website ? [{label:tr ? "Resmî web sitesi" : "Official website",href:brand.website}] : []), ...channels];
  const summary = supplierDescriptions[brand.slug]?.[lang] ?? (tr ? `${brand.name}, Delta’nın yedek parça portföyünde yer alır.` : `${brand.name} is part of Delta’s spare parts portfolio.`);
  return createPortal(
    <dialog ref={ref} aria-labelledby="supplier-profile-title" aria-describedby="supplier-profile-description"
      className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%_-_2rem)] max-w-[34rem] overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 text-[#102342] shadow-2xl backdrop:bg-[#07152e]/70 backdrop:backdrop-blur-sm"
      onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{
        if (e.target !== ref.current) return;
        const box=ref.current!.getBoundingClientRect();
        if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) onClose();
      }}>
      <header className="flex items-center justify-between border-b border-slate-200 px-6 py-3">
        <span className="text-xs font-bold uppercase tracking-[.18em] text-[#1b3a8f]">{tr ? "Marka profili" : "Brand profile"}</span>
        <button type="button" onClick={onClose} aria-label={tr?"Kapat":"Close"} className="grid size-11 place-items-center rounded-full text-slate-700 hover:bg-slate-100 focus-visible:outline-2"><X size={20} /></button>
      </header>
      <div className="px-6 pb-7 pt-6 sm:px-8">
        {brand.hasVerifiedLogo && <div className={"mb-6 flex h-20 items-center " + (brand.logoBackground==="dark"?"w-fit rounded-lg bg-slate-900 px-5":"")}>
          <img src={`/images/brands/${brand.slug}.${brand.logoFormat ?? "png"}`} alt={brand.name} className="max-h-14 w-auto max-w-[min(13rem,100%)] object-contain" />
        </div>}
        <h2 id="supplier-profile-title" className="text-3xl font-black tracking-tight">{brand.name}</h2>
        <p id="supplier-profile-description" className="mt-3 leading-relaxed text-slate-700">{summary}</p>
        {categories.length>0 && <section className="mt-6 border-t border-slate-200 pt-5"><h3 className="mb-3 text-sm font-bold">{tr?"Delta’daki ürün grupları":"Product groups at Delta"}</h3>
          <ul className="flex flex-wrap gap-1.5">{categories.map(c=><li key={c.name} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700">{tr?c.name:c.nameEn}</li>)}</ul>
        </section>}
        {links.length>0 && <div className="mt-6 flex flex-wrap gap-2">{links.map((l,i)=><a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={"inline-flex min-h-11 items-center gap-2 rounded-md px-3.5 text-sm font-semibold "+(i===0&&brand.website?"bg-[#1b3a8f] text-white hover:bg-[#12285f]":"border border-slate-200 hover:bg-slate-50")}>{l.label}<ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>}
      </div>
    </dialog>,document.body);
}
