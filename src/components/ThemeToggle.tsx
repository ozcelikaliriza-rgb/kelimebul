import { Sun, Moon } from "lucide-react";
import type { ThemeMode } from "@/hooks/useTheme";

const icons: Record<ThemeMode, React.ReactNode> = {
  light: <Sun className="w-4 h-4" />,
  dark: <Moon className="w-4 h-4" />,
};

const labels: Record<ThemeMode, string> = {
  light: "Açık",
  dark: "Koyu",
};

export default function ThemeToggle({ mode, onCycle }: { mode: ThemeMode; onCycle: () => void }) {
  return (
    <button
      onClick={onCycle}
      title={labels[mode]}
      className="neo-button flex items-center justify-center w-10 h-10 bg-white dark:bg-black"
    >
      <div className="scale-125">
        {icons[mode]}
      </div>
    </button>
  );
}
