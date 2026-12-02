import { useVisuals } from "@/lib/site-settings";

export function PortalLogo() {
  const { portalLogo } = useVisuals();
  return (
    <img src={portalLogo} alt="Parçabul" width={400} height={100} className="block h-5 w-auto max-w-full object-contain" />
  );
}
