import type { CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const STATS = [
  { num: "80%", label: "dos rios urbanos poluídos por resíduos domésticos" },
  { num: "1kg", label: "de óleo contamina até 25 mil litros de água" },
  {
    num: "40%",
    label: "do lixo reciclável vai ao aterro por mistura incorreta",
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden grain-overlay">
      {/* Background image */}
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ zIndex: -1 }}
      />

      {/* 3-stop gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, #050d07 0%, hsl(150,60%,9%) 45%, hsl(145,55%,7%) 75%, #050d07 100%)",
          opacity: 0.9,
        }}
        aria-hidden="true"
      />

      {/* Radial glow — bottom left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, transparent 70%)",
        }}
      />
      {/* Radial glow — top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary-glow) / 0.15) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="container relative py-32 sm:py-40">
        {/* Animated badge */}
        <div
          className="animate-float inline-flex items-center gap-2 rounded-full border border-white/15
            bg-white/8 backdrop-blur-sm px-4 py-2 text-[12px] font-semibold text-white/75 mb-8"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <span className="h-2 w-2 rounded-full bg-primary-glow animate-pulse-dot flex-shrink-0" />
          Projeto de Conscientização Ambiental · ODS 6
        </div>

        {/* Headline — staggered words */}
        <h1
          className="font-display max-w-[720px] mb-6"
          style={{
            fontSize: "clamp(42px, 6.5vw, 76px)",
            fontVariationSettings: '"opsz" 72, "wght" 800',
            lineHeight: 1.02,
            color: "white",
          }}
        >
          <span
            className="reveal"
            style={{ "--reveal-delay": "0ms" } as CSSProperties}
          >
            O que você descarta hoje{" "}
          </span>
          <em
            className="reveal not-italic"
            style={
              {
                "--reveal-delay": "130ms",
                background:
                  "linear-gradient(135deg, hsl(var(--primary-glow)) 0%, hsl(142,85%,78%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              } as React.CSSProperties
            }
          >
            volta pra você
          </em>
          <span
            className="reveal block"
            style={{ "--reveal-delay": "260ms" } as CSSProperties}
          >
            amanhã.
          </span>
        </h1>

        <p
          className="reveal text-[18px] leading-relaxed text-white/60 max-w-[520px] mb-10"
          style={{ "--reveal-delay": "400ms" } as CSSProperties}
        >
          O descarte incorreto de resíduos polui rios, entope bueiros e
          sobrecarrega o saneamento básico. Pequenas mudanças no dia a dia fazem
          uma diferença enorme.
        </p>

        <div
          className="reveal flex flex-wrap gap-3"
          style={{ "--reveal-delay": "520ms" } as CSSProperties}
        >
          <Button variant="hero" size="lg" asChild>
            <a href="#problema">Entender o problema →</a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="#correto">Ver como fazer certo</a>
          </Button>
        </div>

        {/* Stats row */}
        <div className="reveal-stagger mt-16 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8">
          {STATS.map((s) => (
            <div key={s.num} className="reveal-child">
              <div
                className="font-display font-bold leading-none text-white mb-1"
                style={{
                  fontSize: "clamp(26px, 3.5vw, 36px)",
                  fontVariationSettings: '"opsz" 36, "wght" 800',
                }}
              >
                {s.num}
              </div>
              <div className="text-[13px] text-white/45 max-w-[200px] leading-snug mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="text-[11px] font-medium tracking-widest uppercase text-white/30">
          Veja Mais
        </span>
        <ChevronDown
          size={18}
          className="text-white/30 animate-scroll-bounce"
        />
      </div>
    </section>
  );
}
