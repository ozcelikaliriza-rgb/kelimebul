import { LetterState } from "@/hooks/useWordle";
import { cn } from "@/lib/utils";
import { Delete } from "lucide-react";

const ROWS = [
  ["E", "R", "T", "Y", "U", "I", "O", "P", "Ğ", "Ü"],
  ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ş", "İ"],
  ["ENTER", "Z", "C", "V", "B", "N", "M", "Ö", "Ç", "⌫"],
];

const keyStateStyles: Record<string, string> = {
  correct: "bg-[hsl(var(--neo-correct))] text-black border-black",
  present: "bg-[hsl(var(--neo-present))] text-black border-black",
  absent: "bg-[hsl(var(--neo-absent))] text-black/50 border-black",
};

interface KeyboardProps {
  letterStates: Record<string, LetterState>;
  onKey: (key: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
}

export default function Keyboard({ letterStates, onKey, onEnter, onBackspace }: KeyboardProps) {
  const handleClick = (key: string) => {
    if (key === "ENTER") onEnter();
    else if (key === "⌫") onBackspace();
    else onKey(key);
  };

  return (
    <div className="flex flex-col items-center gap-1.5 w-full max-w-lg mx-auto pb-4">
      {ROWS.map((row, ri) => (
        <div key={ri} className="flex gap-1 sm:gap-1.5 justify-center w-full">
          {row.map((key) => {
            const isSpecial = key === "ENTER" || key === "⌫";
            const state = letterStates[key];
            return (
              <button
                key={key}
                onClick={() => handleClick(key)}
                className={cn(
                  "neo-button flex items-center justify-center font-black select-none uppercase transition-all active:scale-95",
                  isSpecial
                    ? "px-1 sm:px-4 h-12 sm:h-14 text-[9px] sm:text-xs bg-secondary flex-[1.5] sm:flex-none sm:min-w-[64px]"
                    : "flex-1 h-12 sm:h-14 text-sm sm:text-base bg-white dark:bg-black max-w-[42px]",
                  state && keyStateStyles[state]
                )}
              >
                {key === "⌫" ? <Delete className="w-4 h-4 sm:w-5 sm:h-5" /> : key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
