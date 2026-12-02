import { useEffect } from "react";

export function useDocumentMeta(title: string, description: string, robots?: string) {
  useEffect(() => {
    document.title = title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", description);

    if (!robots) return;
    const robotsEl = document.querySelector('meta[name="robots"]');
    const previous = robotsEl?.getAttribute("content") ?? "index, follow";
    robotsEl?.setAttribute("content", robots);
    return () => { robotsEl?.setAttribute("content", previous); };
  }, [title, description, robots]);
}
