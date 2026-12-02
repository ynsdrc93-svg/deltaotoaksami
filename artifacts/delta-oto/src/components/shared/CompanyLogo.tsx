export function CompanyLogo({ className, onDark = false }: { className: string; onDark?: boolean }) {
  return <img src={onDark ? "/images/delta-oto-mottolu.svg?v=2#on-dark" : "/images/delta-oto-mottolu.svg"} alt="Delta Oto Aksamı" width={2045} height={643} className={className} />;
}
