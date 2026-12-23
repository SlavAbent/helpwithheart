import type { Theme } from "./types";

export function useTheme() {
  const theme = useState<Theme>("theme", () => "light");

  onMounted(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") theme.value = saved;
  });

  function toggleTheme() {
    theme.value = theme.value === "light" ? "dark" : "light";
    localStorage.setItem("theme", theme.value);
  }
  return { theme, toggleTheme };
}
