"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="fixed top-4 right-4 z-50 p-2 rounded-md shadow-md bg-white/80 dark:bg-gray-800/80 text-lg"
      title={isDark ? "Switch to light" : "Switch to dark"}
    >
      {isDark ? "🌙" : "☀️"}
    </button>
  );
}
