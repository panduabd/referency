import * as React from "react";

export type SurfaceTheme = "auto" | "dark" | "light";

export function useSurfaceTheme(theme: SurfaceTheme = "auto"): "dark" | "light" {
  const [resolved, setResolved] = React.useState<"dark" | "light">("light");

  React.useEffect(() => {
    if (theme === "dark" || theme === "light") {
      setResolved(theme);
      return;
    }
    const check = () => {
      const isDark =
        document.documentElement.classList.contains("dark") ||
        (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      setResolved(isDark ? "dark" : "light");
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [theme]);

  return resolved;
}
