import { useEffect, useState } from "react";
import { AGENDA_ITEMS, newestFirst } from "./agenda";
import { useSiteCopy } from "./site-content";
import type { Lang } from "./i18n";
import type { AgendaItem } from "./agenda";

export type LocalizedText = Record<Lang, string>;
export type MediaContent = { title: LocalizedText; summary: LocalizedText; body: LocalizedText };
export type MediaAsset = { id: string; mime: string; altTr: string; altEn: string };
export type MediaPost = {
  slug: string;
  content: MediaContent;
  publishedAt: string | null;
  updatedAt: string;
  assets?: MediaAsset[];
};
export type MediaSummary = Pick<MediaPost, "slug" | "publishedAt"> & { content: Omit<MediaContent, "body">; cover?: MediaAsset | null };

export const mediaApi = "/api/media";

export function toAgenda(post: MediaPost | MediaSummary): AgendaItem {
  const date = post.publishedAt ? new Date(post.publishedAt) : undefined;
  const localizedDate = (locale: string) => date?.toLocaleDateString(locale, {
    year: "numeric", month: "long", day: "numeric", timeZone: "Europe/Istanbul",
  }) ?? "";
  const body = "body" in post.content ? post.content.body : undefined;
  return {
    slug: post.slug,
    media: ("assets" in post ? post.assets : "cover" in post && post.cover ? [post.cover] : [])?.map(asset => ({
      kind: asset.mime.startsWith("video/") ? "video" : "image",
      src: `${mediaApi}/assets/${encodeURIComponent(asset.id)}`,
      alt: { tr: asset.altTr, en: asset.altEn },
    })),
    sortDate: post.publishedAt ?? "",
    title: post.content.title,
    summary: post.content.summary,
    body: { tr: body?.tr.split(/\n+/).filter(Boolean) ?? [], en: body?.en.split(/\n+/).filter(Boolean) ?? [] },
    date: { tr: localizedDate("tr-TR"), en: localizedDate("en-GB") },
    category: { tr: "Haber", en: "News" },
    sourceType: "article",
    featured: false,
  };
}

export function useAgenda() {
  const legacy = useSiteCopy("newsArchive", AGENDA_ITEMS);
  const [published, setPublished] = useState<MediaSummary[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${mediaApi}/posts`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : [])
      .then(items => { if (Array.isArray(items)) setPublished(items); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return newestFirst([...published.map(toAgenda), ...legacy]);
}
