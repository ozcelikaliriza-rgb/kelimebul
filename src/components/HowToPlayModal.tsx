import { useState } from "react";
import { HelpCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

const ExampleTile = ({
  letter,
  variant,
}: {
  letter: string;
  variant: "correct" | "present" | "absent" | "empty";
}) => {
  const bgClass =
    variant === "correct"
      ? "tile-correct neo-shadow-sm"
      : variant === "present"
        ? "tile-present neo-shadow-sm"
        : variant === "absent"
          ? "tile-absent neo-shadow-sm"
          : "bg-white dark:bg-black border-2 border-black dark:border-white";

  return (
    <div
      className={`w-10 h-10 flex items-center justify-center font-black text-base uppercase transition-all ${bgClass}`}
    >
      {letter}
    </div>
  );
};

const HowToPlayModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          title="Nasıl Oynanır?"
          className="neo-button flex items-center justify-center w-10 h-10 bg-white dark:bg-black"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-[90vw] sm:max-w-md max-h-[85dvh] overflow-y-auto !rounded-none border-[4px] border-black dark:border-white bg-background p-6 neo-shadow">
        <DialogHeader className="mb-4">
          <DialogTitle className="text-3xl font-black italic uppercase tracking-tighter text-foreground leading-none">
            Nasıl Oynanır?
          </DialogTitle>
          <DialogDescription className="text-xs font-bold uppercase text-muted-foreground mt-1">
            KelimeBul Oyun Kuralları
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6">
          {/* Rules */}
          <section className="bg-white dark:bg-black/20 border-2 border-black dark:border-white p-4 neo-shadow-sm rotate-[0.5deg]">
            <h3 className="text-lg font-black uppercase mb-2 flex items-center gap-2">
              <span className="p-1 bg-accent border-[1px] border-black">📏</span> Kurallar
            </h3>
            <ul className="text-sm font-bold space-y-2 list-none">
              <li className="flex gap-2">
                <span className="text-accent">•</span> 4 ile 8 harf arasındaki gizli kelimeyi tahmin et.
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span> Her seviyede 6 tahmin hakkın var.
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span> Tahminler geçerli Türkçe kelimeler olmalıdır.
              </li>
              <li className="flex gap-2">
                <span className="text-accent">•</span> Her tahminden sonra kutucukların rengi değişir.
              </li>
            </ul>
          </section>

          {/* Color meanings */}
          <section className="bg-white dark:bg-black/20 border-2 border-black dark:border-white p-4 neo-shadow-sm rotate-[-0.5deg]">
            <h3 className="text-lg font-black uppercase mb-3 flex items-center gap-2">
              <span className="p-1 bg-secondary border-[1px] border-black">🎨</span> Renk Anlamları
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center font-black text-base uppercase bg-[hsl(142,100%,50%)] text-black border-2 border-black neo-shadow-sm">K</div>
                <span className="text-sm font-black uppercase">
                  <span className="text-[#00e600] dark:text-[#00ff00]">Yeşil:</span> Harf doğru yerde.
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center font-black text-base uppercase bg-[hsl(45,100%,50%)] text-black border-2 border-black neo-shadow-sm">E</div>
                <span className="text-sm font-black uppercase">
                  <span className="text-[#e6b800] dark:text-[#ffcc00]">Sarı:</span> Harf var, yeri yanlış.
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center font-black text-base uppercase bg-[hsl(0,0%,80%)] text-black border-2 border-black neo-shadow-sm">L</div>
                <span className="text-sm font-black uppercase opacity-60">
                  <span>Gri:</span> Harf kelimede yok.
                </span>
              </div>
            </div>
          </section>

          {/* Color Blind Mode */}
          <section className="bg-accent/10 border-2 border-accent p-4 neo-shadow-sm rotate-[0.5deg]">
            <h3 className="text-lg font-black uppercase mb-1 flex items-center gap-2 text-accent">
              <span className="p-1 bg-accent border-[1px] border-black">👁️</span> Renk Körlüğü Modu
            </h3>
            <p className="text-xs font-bold leading-relaxed mb-4">
              Renkleri ayırt etmekte zorlanan oyuncular için özel semboller ve <span className="text-accent">yüksek kontrastlı</span> renkler sağlar.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center font-black text-xs uppercase bg-[hsl(210,100%,50%)] text-black border-2 border-black neo-shadow-sm relative">
                  K
                  <div className="w-2 h-2 absolute bottom-0.5 right-0.5 bg-black rounded-full" />
                </div>
                <span className="text-sm font-black uppercase">
                  <span className="text-[hsl(210,100%,50%)]">Mavi:</span> Harf doğru yerde.
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center font-black text-xs uppercase bg-[hsl(30,100%,50%)] text-black border-2 border-black neo-shadow-sm relative">
                  E
                  <div className="w-1.5 h-1.5 absolute bottom-0.5 right-0.5 border-2 border-black rounded-full" />
                </div>
                <span className="text-sm font-black uppercase">
                  <span className="text-[hsl(30,100%,50%)]">Turuncu:</span> Harf var, yeri yanlış.
                </span>
              </div>
            </div>
            
            <p className="text-[10px] font-black uppercase text-accent mt-4">
              Göz ikonuna tıklayarak açabilirsin.
            </p>
          </section>

          {/* Tips */}
          <section className="bg-accent/10 border-2 border-accent p-4 neo-shadow-sm rotate-[-0.5deg]">
            <h3 className="text-lg font-black uppercase mb-2 flex items-center gap-2">
              <span className="p-1 bg-accent border-[1px] border-black">💡</span> İpuçları
            </h3>
            <p className="text-xs font-bold leading-relaxed">
              7+ harf uzunluğundaki seviyelerde Joker kullanarak rastgele bir harfi açabilirsin. Jokeri akıllıca kullan!
            </p>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HowToPlayModal;
