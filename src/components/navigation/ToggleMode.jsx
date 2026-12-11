import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../redux/hooks/themeHook";

export const ToggleMode = () => {
  const { theme, toggleTheme } = useTheme(); // true = light, false = dark

  return (
    <div className="rounded-full border-2 border-accent/40 p-0.5 transition-all hover:shadow-[0_0_4px_var(--color-accent)]">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme ? "Switch to dark mode" : "Switch to light mode"}
        className="cursor-pointer rounded-full bg-surface p-3 text-main shadow-[inset_0_2px_8px_rgba(0,0,0,0.2)] transition-colors hover:bg-hover"
      >
        {theme ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </div>
  );
};
