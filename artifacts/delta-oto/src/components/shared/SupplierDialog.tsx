import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronDown, Facebook, Instagram, Link as LinkIcon, Linkedin, X, Youtube } from "lucide-react";
import { type Brand } from "@/lib/brands";
import { brandCatalogUrl, groupCatalogUrl, PARCABUL_LOGIN } from "@/lib/parts-catalog";
import { useLang } from "@/lib/i18n";
import { PRODUCT_CATEGORIES } from "@/lib/categories";
import { supplierDescriptions, supplierChannels } from "@/lib/supplier-profiles";
import { PortalLogo } from "./PortalLogo";

const socialIcons = { Facebook, Instagram, LinkedIn: Linkedin, YouTube: Youtube };

export default function SupplierDialog({ brand, trigger, onClose }: { brand: Brand; trigger: HTMLButtonElement; onClose: () => void }) {
  const groupId = useId();
  const [groupsOpen, setGroupsOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const lang = useLang(), tr = lang === "tr";
  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);
  const categories = PRODUCT_CATEGORIES.filter(c => c.brandSlugs.includes(brand.slug)).sort((a,b)=>(tr?a.name:a.nameEn).localeCompare(tr?b.name:b.nameEn,lang));
  const channels = supplierChannels[brand.slug] ?? [];
  const catalog = brandCatalogUrl(brand);
  const portalLabel = catalog===PARCABUL_LOGIN ? (tr?"Parçabul’a giriş":"Sign in to Parçabul") : (tr?brand.name+" ürünlerini Parçabul’da inceleyin":"View "+brand.name+" products on Parçabul");
  return createPortal(
    <dialog ref={ref} className="supplier-dialog" aria-labelledby="supplier-profile-title" aria-describedby="supplier-profile-description"
      onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{
        if(e.target!==ref.current) return;
        const box=ref.current!.getBoundingClientRect();
        if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom) onClose();
      }}>
      <div className="supplier-dialog-head">
        <h2 id="supplier-profile-title" className="sr-only">{brand.name}</h2>
        <img src={`/images/brands/${brand.slug}.${brand.logoFormat ?? "png"}`} alt={brand.name} className={brand.logoBackground==="dark"?"on-dark":undefined}/>
        <button type="button" onClick={onClose} className="supplier-close" aria-label={tr?"Kapat":"Close"}><X aria-hidden="true" size={20}/></button>
      </div>
      <div className="supplier-dialog-body">
        <p id="supplier-profile-description">{supplierDescriptions[brand.slug]?.[lang]}</p>
        {(brand.website || channels.length>0) && <div className="supplier-actions">
          {brand.website && <a href={brand.website} className="supplier-website" target="_blank" rel="noopener noreferrer">{tr?"Web sitesi":"Website"}<ArrowUpRight size={14} aria-hidden="true"/></a>}
          {channels.length>0 && <div className="supplier-socials">{channels.map(({label,href})=>{
            const Icon = socialIcons[label as keyof typeof socialIcons] || LinkIcon;
            return <a key={href} href={href} target="_blank" rel="noopener noreferrer" title={label} aria-label={brand.name+" · "+label}><Icon size={16} aria-hidden="true"/></a>;
          })}</div>}
        </div>}
        <section className="supplier-products" aria-label={tr?"Ürünler":"Products"}>
          <div className="supplier-products-head">
            {categories.length>0 ? (
              <button type="button" className="supplier-group-toggle" aria-expanded={groupsOpen} aria-controls={groupId} onClick={()=>setGroupsOpen(open=>!open)}>
                <span>{tr?"Ürün grupları":"Product groups"}</span>
                <span className="supplier-group-count">{categories.length}</span>
                <ChevronDown aria-hidden="true" size={16}/>
              </button>
            ) : <span className="supplier-products-label">{tr?"Ürünler":"Products"}</span>}
            <a href={catalog} className="supplier-portal" target="_blank" rel="noopener noreferrer" title={portalLabel} aria-label={portalLabel}><PortalLogo/></a>
          </div>
          {categories.length>0 && <ul id={groupId} className="supplier-group-list" hidden={!groupsOpen}>{categories.map(c=>{
            const href=groupCatalogUrl(brand,c.name), label=tr?c.name:c.nameEn;
            return <li key={c.name}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={12} aria-hidden="true"/></a> : label}</li>;
          })}</ul>}
        </section>
      </div>
    </dialog>, document.body);
}
