import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CopyValue = string | boolean;
export type Overrides = Record<string, CopyValue>;
export type SiteContent = Record<string, Overrides>;
export type CopyField = { path: string; original: CopyValue };

const context = createContext<SiteContent>({});
const ignored = new Set(["slug", "id", "key", "plate", "icon", "Icon", "logoFormat", "hasVerifiedLogo", "origin", "sourceType", "platform", "kind"]);
const safeSegment = /^[\p{L}\d_-]+$/u;

function mapCopy(value: unknown, visit: (path: string, value: CopyValue) => CopyValue, path = ""): unknown {
  if (typeof value === "string" || typeof value === "boolean") return visit(path, value);
  if (Array.isArray(value)) return value.map((child, index) => mapCopy(child, visit, path ? `${path}.${index}` : String(index)));
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [
      key, ignored.has(key) || !safeSegment.test(key) ? child : mapCopy(child, visit, path ? `${path}.${key}` : key),
    ]));
  }
  return value;
}

export function fieldsFor(value: unknown) {
  const fields: CopyField[] = [];
  mapCopy(value, (path, original) => { fields.push({ path, original }); return original; });
  return fields;
}

function safeOverride(path: string, original: CopyValue, value: CopyValue) {
  if (typeof value !== typeof original) return original;
  if (typeof value !== "string" || typeof original !== "string") return value;
  // URLs, including image paths, cannot be turned into script or protocol-relative links.
  const urlField = /(?:href|url|src|image|website)$/i.test(path) || /^(https?:|mailto:|tel:|\/|#)/i.test(original);
  if (urlField && !/^(https:\/\/[^\s]+|\/(?![\/\\])[^\s]*|#[\w-]+|mailto:[^\s@]+@[^\s@]+|tel:\+?[\d-]+)$/i.test(value)) return original;
  return value;
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<SiteContent>({});
  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/site/content", { signal: abort.signal })
      .then(response => response.ok ? response.json() : {})
      .then(data => { if (data && typeof data === "object" && !Array.isArray(data)) setValues(data as SiteContent); })
      .catch(() => {});
    return () => abort.abort();
  }, []);
  return <context.Provider value={values}>{children}</context.Provider>;
}

function newsAssetOverride(original: CopyValue, value: CopyValue) {
  if (typeof value !== "string") return original;
  const path = value.replace(/^\/images\/news\//, "/api/news/archive/");
  return /^\/api\/(?:news\/archive\/[a-z0-9-]+\.(?:webp|mp4)|(?:media\/assets|site\/images)\/[a-f0-9-]{36})$/.test(path) ? path : original;
}

export function useSiteCopy<T>(section: string, defaults: T): T {
  const overrides = useContext(context)[section];
  return useMemo(() => {
    if (!overrides) return defaults;
    return mapCopy(defaults, (path, original) => {
      if (!Object.hasOwn(overrides, path)) return original;
      const value = overrides[path];
      if (section === "newsArchive" && /\.media\.\d+\.(src|poster|thumbnail)$/.test(path)) {
        return newsAssetOverride(original, value);
      }
      return safeOverride(path, original, value);
    }) as T;
  }, [defaults, overrides, section]);
}

export function useOverrides(section: string) {
  return useContext(context)[section];
}

export function addedCopy<T extends Record<string, CopyValue>>(overrides: Overrides | undefined, template: T): Record<string, T> {
  if (!overrides) return {};
  const ids = Object.entries(overrides).flatMap(([path, value]) => {
    const match = /^new\.([a-z0-9]+(?:-[a-z0-9]+)*)\.record$/.exec(path);
    return match && value === true ? [match[1]] : [];
  });
  return Object.fromEntries(ids.map(id => [id, mapCopy(template, (path, original) => {
    const key = `new.${id}.${path}`;
    return Object.hasOwn(overrides, key) ? safeOverride(path, original, overrides[key]) : original;
  }) as T]));
}
