import { createContext, lazy, Suspense, useCallback, useContext, useState, type ReactNode } from "react";
import type { Brand } from "@/lib/brands";

const Profile = lazy(() => import("./SupplierDialog"));
type Selection = { brand: Brand; trigger: HTMLButtonElement };
const OpenProfile = createContext<(brand: Brand, trigger: HTMLButtonElement) => void>(() => {});
export const useOpenSupplier = () => useContext(OpenProfile);

export function SupplierProfiles({ children }: { children: ReactNode }) {
  const [selected, select] = useState<Selection | null>(null);
  const open = useCallback((brand: Brand, trigger: HTMLButtonElement) => select({ brand, trigger }), []);
  const close = useCallback(() => select(null), []);
  return <OpenProfile.Provider value={open}>
    {children}
    {selected && <Suspense fallback={null}><Profile key={selected.brand.slug} {...selected} onClose={close} /></Suspense>}
  </OpenProfile.Provider>;
}
