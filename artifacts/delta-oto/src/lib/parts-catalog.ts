// Use only URLs supplied by the portal. Its public login does not expose filter parameters.
type CatalogBrand = {
  catalog?: { products?: string; byProductGroup?: Record<string, string> };
};
export const PARCABUL_LOGIN = "https://b2b.parcabul.com.tr/login.aspx";
function trustedCatalogUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.origin === "https://b2b.parcabul.com.tr" && !url.username && !url.password ? url.href : undefined;
  } catch { return undefined; }
}
export const brandCatalogUrl = (brand: CatalogBrand) => trustedCatalogUrl(brand.catalog?.products) ?? PARCABUL_LOGIN;
export const groupCatalogUrl = (brand: CatalogBrand, group: string) => trustedCatalogUrl(brand.catalog?.byProductGroup?.[group]);
