import { useCompany } from "@/lib/site-settings";

export function CompanyLogo({ className, onDark = false }: { className: string; onDark?: boolean }) {
  const { companyName, logoUrl } = useCompany();
  const src = onDark && logoUrl === "/images/delta-oto-mottolu.svg" ? logoUrl + "?v=2#on-dark" : logoUrl;
  return <img src={src} alt={companyName} width={2045} height={643} className={className} />;
}
