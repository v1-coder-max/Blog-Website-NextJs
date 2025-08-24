"use client";
import { useTheme } from "next-themes";

export default function ThemeToggle(){
  const { theme, setTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button onClick={()=>setTheme(next)} className="btn" aria-label="Toggle theme">
      {theme === "dark" ? "🌞 Light" : "🌙 Dark"}
    </button>
  );
}
