import { useEffect } from "react";
import { useLocation } from "wouter";

export function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // SPA'da tek bir HTML dokümanı olduğu için tarayıcının kendi geri/ileri
    // scroll restore'u yanlış konuma zıplatabilir — tek kaynak bu effect olsun.
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}
