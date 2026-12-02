import { useCompany } from "@/lib/site-settings";

export function CompanyLogo({ className }: { className: string }) {
  const { companyName, logoUrl } = useCompany();
  return <img src={logoUrl} alt={companyName} width={2045} height={643} className={className} />;
}
