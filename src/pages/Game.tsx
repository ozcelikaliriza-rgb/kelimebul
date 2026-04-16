import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useWordle, trUpper, GameMode } from "@/hooks/useWordle";
import { useThemeContext } from "@/contexts/ThemeContext";
import WordGrid from "@/components/WordGrid";
import Keyboard from "@/components/Keyboard";
import ThemeToggle from "@/components/ThemeToggle";
import { Lightbulb, Timer, Eye, Share2, Zap, BookOpen } from "lucide-react";
import HowToPlayModal from "@/components/HowToPlayModal";

import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const formatTime = (s: number) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

const Index = () => {
  const game = useWordle();
  const { mode, cycleTheme, colorBlind, toggleColorBlind } = useThemeContext();
  const [selectedMode, setSelectedMode] = useState<GameMode>("standard");


  // Auto-focus for immediate typing
  useEffect(() => {
    window.focus();
  }, [game.currentLevelIndex]);


  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      
      const raw = e.key;
      if (raw === "Enter") {
        e.preventDefault();
        game.submitGuess();
      } else if (raw === "Backspace") {
        game.removeLetter();
      } else if (raw.length === 1) {
        const key = trUpper(raw);
        if (/^[A-ZÇĞİÖŞÜ]$/.test(key)) {
          game.addLetter(key);
        }
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [game.gameStarted, game.gameOver, game.currentLevelIndex, game.submitGuess, game.removeLetter, game.addLetter]);

  if (game.loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-lg font-bold text-foreground">Yükleniyor...</p>
      </div>
    );
  }

  const fadeVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.4 } },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  if (!game.gameStarted) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="home"
          variants={fadeVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex min-h-screen flex-col items-center justify-center bg-background px-4 gap-8"
        >
          {/* Utility row for home screen */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-end items-center gap-3">
            <HowToPlayModal />
            <button
              onClick={toggleColorBlind}
              title="Renk körlüğü modu"
              className={cn(
                "neo-button w-10 h-10 flex items-center justify-center transition-all",
                colorBlind ? "bg-foreground text-background" : "bg-white dark:bg-black"
              )}
            >
              <Eye className="w-5 h-5" />
            </button>
            <ThemeToggle mode={mode} onCycle={cycleTheme} />
          </div>

          <div className="flex flex-col items-center gap-2 sm:gap-4 mt-8">
            <h1 className="text-6xl sm:text-8xl font-black tracking-tighter text-foreground uppercase italic scale-105 sm:scale-110 flex flex-col items-center leading-[0.8]">
              <span>Kelime</span>
              <span className="text-accent">Bul</span>
            </h1>
            <p className="text-[10px] sm:text-sm font-bold bg-secondary px-3 py-1 border-2 border-black dark:border-white neo-shadow-sm rotate-1 mt-6 sm:mt-10">
              4-8 HARFLİ KELİMELERİ BUL!
            </p>
          </div>

          {/* Mode selector — large buttons */}
          <div className="flex flex-col gap-5 w-full max-w-xs">
            <button
              onClick={() => {
                setSelectedMode("standard");
                game.startGame("standard");
              }}
              className="neo-button flex items-center justify-center gap-3 w-full py-5 bg-accent text-black text-lg font-black uppercase rotate-[-1deg]"
            >
              <BookOpen className="w-6 h-6" />
              Standart Mod
            </button>
            <button
              onClick={() => {
                setSelectedMode("suddenDeath");
                game.startGame("suddenDeath");
              }}
              className="neo-button flex items-center justify-center gap-3 w-full py-5 bg-secondary text-black text-lg font-black uppercase rotate-1"
            >
              <Zap className="w-6 h-6" />
              Zamana Karşı
            </button>
            <div className="bg-white dark:bg-black border-2 border-black dark:border-white p-3 neo-shadow-sm">
              <p className="text-[11px] font-black text-center uppercase leading-tight">
                Zamana Karşı: 10 dakika, her doğru kelime +30 saniye!
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  if (game.gameOver) {
    const isSuddenDeath = game.gameMode === "suddenDeath";
    const allSolved = game.results.every((r) => r.solved);

    const showFailedWord = isSuddenDeath ? game.lastFailedWord || game.targetWord : !allSolved ? game.targetWord : null;

    const emojiGrid = game.results
      .map((r) => {
        if (!r.solved) return "❌";
        return Array.from({ length: r.attempts }, (_, i) => (i < r.attempts - 1 ? "⬜" : "🟩")).join("");
      })
      .join("\n");

    const solvedCount = game.results.filter((r) => r.solved).length;
    const shareText = isSuddenDeath
      ? `KelimeBul'da ${formatTime(game.elapsedSeconds)} sürede ${game.totalWordsGuessed} kelime bildim! Sen de dene:\n\n${emojiGrid}`
      : `KelimeBul'da ${formatTime(game.elapsedSeconds)} sürede ${solvedCount} kelime bildim! Sen de dene:\n\n${emojiGrid}`;

    const encodedText = encodeURIComponent(shareText);
    const shareUrl = encodeURIComponent(window.location.href);

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="results"
          variants={fadeVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex min-h-[100dvh] flex-col items-center justify-between bg-background px-4 py-8 overflow-y-auto"
        >
          {/* Utility row for results screen */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-end items-center gap-3">
            <HowToPlayModal />
            <button
              onClick={toggleColorBlind}
              title="Renk körlüğü modu"
              className={cn(
                "neo-button w-10 h-10 flex items-center justify-center transition-all",
                colorBlind ? "bg-foreground text-background" : "bg-white dark:bg-black"
              )}
            >
              <Eye className="w-5 h-5" />
            </button>
            <ThemeToggle mode={mode} onCycle={cycleTheme} />
          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full max-w-xs">
            <div className="bg-white dark:bg-black border-[4px] border-black dark:border-white p-6 neo-shadow w-full flex flex-col items-center gap-4">
              <h1 className="text-4xl font-black text-foreground uppercase italic italic text-center leading-none">
                {isSuddenDeath ? "Süre Bitti!" : allSolved ? "Tebrikler!" : "Oyun Bitti"}
              </h1>

              {/* Reveal failed word */}
              {showFailedWord && (
                <div className="flex flex-col items-center gap-1 w-full bg-destructive p-3 border-2 border-black dark:border-white neo-shadow-sm">
                  <span className="text-[10px] font-black uppercase text-white/80">Aranan Kelime:</span>
                  <span className="text-2xl font-black text-white">{showFailedWord}</span>
                </div>
              )}

              {/* Stats */}
              <div className="flex flex-col items-center gap-2 w-full">
                <div className="flex items-center gap-4">
                  <p className="text-xl font-black text-foreground flex items-center gap-2 bg-accent px-4 py-2 border-2 border-black dark:border-white neo-shadow-sm">
                    <Timer className="w-6 h-6" /> {formatTime(game.elapsedSeconds)}
                  </p>
                </div>
                {isSuddenDeath && (
                  <p className="text-sm font-bold uppercase bg-secondary px-3 py-1 border-2 border-black dark:border-white neo-shadow-sm">
                    {game.totalWordsGuessed} Kelime · {game.highestLevel} Harf
                  </p>
                )}
              </div>

              {/* Share buttons */}
              <div className="flex flex-col items-center gap-3 w-full mt-2">
                <span className="text-[10px] font-black uppercase">Sonucu Paylaş:</span>
                <div className="flex flex-wrap justify-center gap-2">
                  <a
                    href={`https://wa.me/?text=${encodedText}%20${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-button px-4 py-2 bg-[#25D366] text-black text-xs font-black uppercase"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-button px-4 py-2 bg-white text-black text-xs font-black uppercase"
                  >
                    X
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-button px-4 py-2 bg-[#1877F2] text-white text-xs font-black uppercase"
                  >
                    Facebook
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-button px-4 py-2 bg-[#0077B5] text-white text-xs font-black uppercase"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <button
              onClick={game.restartGame}
              className="neo-button px-12 py-4 bg-foreground text-background text-lg font-black uppercase scale-110 active:scale-100 transition-transform"
            >
              Ana Menü
            </button>
          </div>


        </motion.div>
      </AnimatePresence>
    );
  }

  const isSuddenDeath = game.gameMode === "suddenDeath";
  const timerDisplay = isSuddenDeath ? formatTime(game.remainingSeconds) : formatTime(game.elapsedSeconds);
  const timerUrgent = isSuddenDeath && game.remainingSeconds <= 60;

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center bg-background px-1 py-0 overflow-x-hidden overflow-y-auto">
      {/* Header */}
      <header className="flex items-center justify-between w-full max-w-lg px-3 py-4">
        <div className="flex flex-col">
          <button 
            onClick={game.restartGame}
            className="text-xl sm:text-2xl font-black italic uppercase tracking-tighter text-foreground leading-none hover:opacity-80 transition-opacity"
          >
            KelimeBul
          </button>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[11px] font-black uppercase bg-white dark:bg-black px-1.5 py-0.5 border-2 border-black dark:border-white neo-shadow-sm">
              Seviye {game.currentLevelIndex + 1}
            </span>
            <div className="flex gap-1.5">
              {game.levels.map((l, i) => (
                <div
                  key={l}
                  className={`w-3 h-3 border-2 border-black dark:border-white transition-all ${
                    i < game.currentLevelIndex
                      ? "bg-[hsl(var(--neo-correct))]"
                      : i === game.currentLevelIndex
                        ? "bg-foreground scale-125"
                        : "bg-white dark:bg-black/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {(game.hintsRemaining > 0 || (game.revealedIndices.size > 0 && game.wordLength >= 7)) && (
            <button
              onClick={game.useHint}
              disabled={game.hintsRemaining <= 0}
              className={cn(
                "neo-button flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-black uppercase transition-all",
                game.hintsRemaining > 0
                  ? "bg-accent text-black"
                  : "bg-muted text-muted-foreground opacity-50 cursor-not-allowed",
              )}
            >
              <Lightbulb className="w-4 h-4" />
              {game.hintsRemaining > 0 ? `${game.hintsRemaining}` : "0"}
            </button>
          )}
          <span
            className={cn(
              "neo-button bg-white dark:bg-black px-3 py-1.5 text-sm font-black flex items-center gap-1.5",
              timerUrgent ? "text-destructive" : "text-foreground",
            )}
          >
            <Timer className="w-4 h-4" />
            {timerDisplay}
          </span>
          <HowToPlayModal />
          <button
            onClick={toggleColorBlind}
            title="Renk körlüğü modu"
            className={cn(
              "neo-button w-9 h-9 flex items-center justify-center transition-all",
              colorBlind ? "bg-foreground text-background" : "bg-white dark:bg-black"
            )}
          >
            <Eye className="w-4 h-4" />
          </button>
          <ThemeToggle mode={mode} onCycle={cycleTheme} />
        </div>
      </header>

      {/* Failed word overlay */}
      <AnimatePresence>
        {game.showingFailedWord && game.lastFailedWord && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 px-8 py-4 border-[4px] border-black dark:border-white bg-destructive neo-shadow"
          >
            <span className="text-[10px] font-black uppercase text-white/80 leading-none">Aranan Kelime:</span>
            <span className="text-3xl font-black text-white leading-none">{game.lastFailedWord}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid */}
      <div className="flex-1 flex items-center justify-center min-h-0">
        <WordGrid
          guesses={game.guesses}
          currentGuess={game.currentGuess}
          wordLength={game.wordLength}
          maxAttempts={game.maxAttempts}
          shake={game.shake}
          bounceRow={game.bounceRow}
          flipRow={game.flipRow}
          revealedIndices={game.revealedIndices}
          targetWord={game.targetWord}
          colorBlind={colorBlind}
        />
      </div>

      {/* Keyboard */}
      <div className="w-full pt-0.5">
        <Keyboard
          letterStates={game.letterStates}
          onKey={game.addLetter}
          onEnter={game.submitGuess}
          onBackspace={game.removeLetter}
        />
      </div>

      {/* Ad Area */}
      <div className="w-full flex justify-center py-2 px-2 mt-auto">
        <div className="w-full max-w-md h-[50px] sm:h-[80px] bg-white/50 dark:bg-black/20 border-2 border-dashed border-black dark:border-white neo-shadow-sm flex flex-col items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
          <span className="text-[9px] font-black uppercase text-foreground/40 tracking-widest leading-none mb-1">REKLAM / ADVERTISEMENT</span>
          <div className="text-[11px] font-bold text-foreground/20 italic uppercase italic">320x50 / 728x90</div>
        </div>
      </div>
    </div>
  );
};

export default Index;
