import type { CSSProperties } from "react";
import { useCountUp } from "@/hooks/useCountUp";

// Sub-component so each card can call useCountUp independently (hooks can't be in .map())
interface StatDef {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  desc: string;
  isStatic?: boolean;
  staticVal?: string;
}

function AnimatedStat({ stat }: { stat: StatDef }) {
  const [value, ref] = useCountUp({
    end: stat.end,
    prefix: stat.prefix,
    suffix: stat.suffix,
    duration: stat.duration ?? 2000,
  });

  return (
    <div
      className="rounded-2xl h-full flex flex-col border bg-white p-6 sm:p-8 backdrop-blur-sm
        transition-all duration-300 hover:bg-white/6 hover:border-white/15"
      style={{ borderColor: "rgba(255,255,255,0.08)" }}
    >
      <div
        className="font-display font-bold leading-none mb-3"
        style={{
          fontSize: "clamp(30px,4vw,44px)",
          fontVariationSettings: '"opsz" 36, "wght" 800',
          color: "hsl(var(--impact-glow))",
        }}
      >
        {stat.isStatic ? (
          <span>{stat.staticVal}</span>
        ) : (
          <span ref={ref}>{value}</span>
        )}
      </div>
      <p className="text-[13px] leading-snug text-black">{stat.desc}</p>
    </div>
  );
}

const STATS: StatDef[] = [
  {
    end: 25,
    suffix: "mil",
    duration: 2200,
    desc: "litros de água protegidos por cada litro de óleo coletado corretamente",
  },
  {
    end: 30,
    prefix: "−",
    suffix: "%",
    duration: 1800,
    desc: "de entupimentos na rede com descarte correto em apenas um bairro",
  },
  {
    end: 3,
    suffix: "×",
    duration: 1500,
    desc: "mais material reciclado quando a separação é feita de forma correta",
  },
  {
    end: 0,
    isStatic: true,
    staticVal: "R$0",
    desc: "de custo para o cidadão. Todos os pontos de coleta são gratuitos",
  },
];

const PASSOS = [
  {
    num: "1",
    title: "Você descarta certo",
    desc: "Um hábito pequeno que começa em casa e leva menos de 2 minutos.",
  },
  {
    num: "2",
    title: "O sistema funciona melhor",
    desc: "Menos entupimentos, menos contaminação, coleta mais eficiente.",
  },
  {
    num: "3",
    title: "Sua comunidade ganha",
    desc: "Água mais limpa, ruas sem alagamento, menos doenças, menos gastos públicos.",
  },
];

export function ImpactoSection() {
  return (
    <section
      id="impacto"
      className="py-24 grain-overlay"
      style={{ backgroundColor: "hsl(var(--impact-bg))" }}
    >
      <div className="container">
        {/* Header */}
        <div className="reveal mb-4">
          <span
            className="text-[11px] font-bold tracking-[0.1em] uppercase mb-3 block"
            style={{ color: "hsl(var(--impact-glow))" }}
          >
            Impacto Positivo
          </span>
          <h2
            className="font-display text-[clamp(28px,4vw,48px)] font-bold text-white mb-4"
            style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
          >
            Quando cada um faz a sua parte,
            <br />
            <em
              className="not-italic"
              style={{ color: "hsl(var(--impact-glow))" }}
            >
              a cidade inteira muda.
            </em>
          </h2>
          <p
            className="text-[17px] max-w-[520px] mt-4 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Não precisa de grandes gestos. A soma de hábitos simples tem efeito
            real e mensurável.
          </p>
        </div>

        {/* Animated stats grid */}
        <div className="reveal-stagger mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {STATS.map((s, i) => (
            <div
              key={i}
              className="reveal-child"
              style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
            >
              <AnimatedStat stat={s} />
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="reveal-stagger mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
          {PASSOS.map((p, i) => (
            <div
              key={p.num}
              className="reveal-child flex flex-col h-full items-start gap-4"
            >
              <div
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full
                  border-2 font-display text-sm font-bold flex-shrink-0"
                style={{
                  borderColor: "hsl(var(--impact-glow) / 0.35)",
                  background: "hsl(var(--impact-glow) / 0.12)",
                  color: "hsl(var(--impact-glow))",
                  fontVariationSettings: '"opsz" 14, "wght" 800',
                }}
              >
                {p.num}
              </div>
              <div>
                <h4
                  className="font-display text-[15px] font-bold text-white mb-1"
                  style={{ fontVariationSettings: '"opsz" 16, "wght" 700' }}
                >
                  {p.title}
                </h4>
                <p
                  className="text-[13px] leading-relaxed"
                  style={{ color: "rgba(255,255,255,0.5)" }}
                >
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
