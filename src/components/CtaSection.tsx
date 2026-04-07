import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const checks = ["Gratuito", "Sem cadastro", "Menos de 5 minutos", "Impacto real"];

export function CtaSection() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: "Descarte Consciente", url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copiado! Compartilhe com quem você conhece.");
    }
  };

  return (
    <section id="cta" className="py-24 bg-rich-black grain-overlay overflow-hidden">
      <div className="container">
        <div className="reveal relative overflow-hidden rounded-3xl border border-zinc-800 px-8 py-20 text-center sm:px-16">
          {/* Radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-80px] h-[360px] w-[600px] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse at center, hsl(var(--primary)/0.25) 0%, transparent 70%)",
            }}
          />

          {/* Big decorative background word */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span
              className="font-display font-bold select-none"
              style={{
                fontSize: "clamp(100px,20vw,240px)",
                color: "white",
                opacity: 0.025,
                fontVariationSettings: '"opsz" 72, "wght" 900',
                lineHeight: 1,
              }}
            >
              Agir
            </span>
          </div>

          {/* Content */}
          <h2
            className="relative font-display text-[clamp(28px,4vw,46px)] font-bold text-white mb-4 leading-tight"
            style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
          >
            Você já sabe o que fazer.
            <br />
            <em
              className="not-italic"
              style={{
                background:
                  "linear-gradient(135deg, hsl(var(--primary-glow)) 0%, hsl(142,85%,78%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              O próximo passo é agir.
            </em>
          </h2>

          <p className="relative text-[17px] text-white/55 max-w-[460px] mx-auto mb-9 leading-relaxed">
            Compartilhe essas informações com quem você conhece. Cada pessoa que muda um hábito multiplica o impacto.
          </p>

          {/* Check list */}
          <div className="relative flex flex-wrap justify-center gap-x-7 gap-y-3 mb-10">
            {checks.map((c) => (
              <span key={c} className="flex items-center gap-2 text-[14px] font-medium text-white/55">
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full flex-shrink-0"
                  style={{ background: "hsl(var(--primary)/0.3)" }}
                >
                  <Check size={11} strokeWidth={3} className="text-primary-glow" />
                </span>
                {c}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="relative flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <a href="#erros">Revisar os erros →</a>
            </Button>
            <Button
              size="lg"
              onClick={handleShare}
              className="border border-white/15 bg-white/8 text-white hover:bg-white/15 hover:border-white/25
                backdrop-blur-sm transition-all duration-300"
            >
              Compartilhar esta página
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
