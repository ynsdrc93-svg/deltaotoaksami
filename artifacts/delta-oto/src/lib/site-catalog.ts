import { CLASSIFIED_BRANDS, type Brand } from "./brands";
import { PRODUCT_CATEGORIES } from "./categories";
import { addedCopy, useOverrides, useSiteCopy } from "./site-content";

export const brandDefaults = Object.fromEntries(CLASSIFIED_BRANDS.map(brand => [
  brand.slug, { name: brand.name, website: brand.website ?? "", logoUrl: "", visible: true },
]));

export const productGroupDefaults = PRODUCT_CATEGORIES.map(category => ({
  name: category.name,
  nameEn: category.nameEn,
  description: category.description,
  descriptionEn: category.descriptionEn,
  brands: category.brandSlugs.join(", "),
}));

export const newBrand = { name: "", website: "", logoUrl: "", market: "global", visible: true };

export function useSiteBrands(): Brand[] {
  const data = useSiteCopy("brands", brandDefaults);
  const added = addedCopy(useOverrides("brands"), newBrand);
  const additions: Brand[] = Object.entries(added).flatMap(([slug, brand]) =>
    !Object.hasOwn(brandDefaults, slug) && brand.visible && brand.name.trim()
      ? [{ slug, name: brand.name, origin: brand.market === "yerli" ? "yerli" : "global",
          website: brand.website || undefined, logoUrl: brand.logoUrl || undefined, hasVerifiedLogo: false }]
      : []);
  return [...CLASSIFIED_BRANDS.filter(brand => data[brand.slug].visible).map(brand => ({
    ...brand,
    name: data[brand.slug].name,
    website: data[brand.slug].website || undefined,
    logoUrl: data[brand.slug].logoUrl || undefined,
  })), ...additions];
}

export function useSiteProductGroups() {
  const data = useSiteCopy("productGroups", productGroupDefaults);
  return PRODUCT_CATEGORIES.map((category, index) => {
    const { brands, ...copy } = data[index];
    return { ...category, ...copy, key: category.name, brandSlugs: Array.from(new Set(brands.split(",").map(slug => slug.trim()).filter(slug => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)))) };
  });
}
