"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export const THEMES = [
  { hex: "#E63946", name: "Vermelho" },
  { hex: "#3A86FF", name: "Azul" },
  { hex: "#2FBF71", name: "Verde" },
  { hex: "#FF8A3D", name: "Laranja" },
  { hex: "#9B5DE5", name: "Roxo" },
  { hex: "#7D8A99", name: "Grafite" },
  { hex: "#C58A48", name: "Sépia" },
  { hex: "#6F6F6F", name: "Preto e Branco" },
] as const;

export const DEFAULT_ACCENT = "#E63946";
const STORAGE_KEY = "inkshelf-accent";
const VALID_HEXES = THEMES.map((t) => t.hex as string);

function validAccent(hex: string | null | undefined): string {
  const up = (hex ?? "").toUpperCase();
  return VALID_HEXES.includes(up) ? up : DEFAULT_ACCENT;
}

function accentSoft(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},0.14)`;
}

interface ThemeContextValue {
  accent: string;
  setAccent: (hex: string) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  accent: DEFAULT_ACCENT,
  setAccent: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = useState(DEFAULT_ACCENT);

  // Reidrata a escolha persistida (o script inline no layout já aplicou as
  // CSS variables antes do paint; aqui sincronizamos o estado React).
  useEffect(() => {
    setAccentState(validAccent(localStorage.getItem(STORAGE_KEY)));
  }, []);

  const setAccent = useCallback((hex: string) => {
    const next = validAccent(hex);
    setAccentState(next);
    const root = document.documentElement;
    root.style.setProperty("--accent", next);
    root.style.setProperty("--accent-soft", accentSoft(next));
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  return (
    <ThemeContext.Provider value={{ accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}
