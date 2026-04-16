import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "wordle-colorblind";

export function useAccessibility() {
  const [colorBlind, setColorBlind] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(STORAGE_KEY) === "true";
  });

  // Renk körü modunu uygulayan basit fonksiyon
  const applyStyles = useCallback((enabled: boolean) => {
    const root = document.documentElement;
    if (enabled) {
      root.classList.add("colorblind");
      // Yeşil -> Mavi (Correct)
      root.style.setProperty("--neo-correct", "210 100% 50%");
      // Sarı -> Turuncu (Present)
      root.style.setProperty("--neo-present", "30 100% 50%");
    } else {
      root.classList.remove("colorblind");
      root.style.removeProperty("--neo-correct");
      root.style.removeProperty("--neo-present");
    }
  }, []);

  // Sadece başlangıçta ve mod değiştiğinde çalışır (DÖNGÜ YOK)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(colorBlind));
    applyStyles(colorBlind);
  }, [colorBlind, applyStyles]);

  const toggleColorBlind = useCallback(() => {
    setColorBlind((prev) => !prev);
  }, []);

  return { colorBlind, toggleColorBlind };
}
