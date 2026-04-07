const CYCLE_STEPS = [
  {
    emoji: "🗑️",
    num: "01",
    label: "Descarte Incorreto",
    desc: "Óleo na pia, pilha no lixo, medicamento no vaso.",
    color: "hsl(var(--primary-glow))",
    bg: "hsl(var(--primary) / 0.08)",
    border: "hsl(var(--primary) / 0.3)",
  },
  {
    emoji: "☠️",
    num: "02",
    label: "Contaminação",
    desc: "Rios, solo e lençóis freáticos recebem toxinas.",
    color: "hsl(var(--primary-glow))",
    bg: "hsl(var(--primary) / 0.08)",
    border: "hsl(var(--primary) / 0.3)",
  },
  {
    emoji: "🤒",
    num: "03",
    label: "Doenças",
    desc: "Dengue, leptospirose, intoxicações na comunidade.",
    color: "hsl(var(--primary-glow))",
    bg: "hsl(var(--primary) / 0.08)",
    border: "hsl(var(--primary) / 0.3)",
  },
  {
    emoji: "💸",
    num: "04",
    label: "Custo Público",
    desc: "Bilhões em saúde, saneamento e limpeza urbana.",
    color: "hsl(var(--primary-glow))",
    bg: "hsl(var(--primary) / 0.08)",
    border: "hsl(var(--primary) / 0.3)",
  },
];

export function CicloSection() {
  return (
    <section className="py-24 bg-secondary overflow-hidden">
      <div className="container">
        {/* Header */}
        <div className="reveal mb-14">
          <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary mb-3 block">
            Entenda o Ciclo
          </span>
          <h2
            className="font-display text-[clamp(28px,4vw,44px)] font-bold text-foreground mb-4"
            style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
          >
            Um hábito errado,{" "}
            <span className="italic text-primary">quatro consequências.</span>
          </h2>
          <p className="text-[17px] text-muted-foreground max-w-[520px] leading-relaxed">
            O descarte incorreto não é um problema isolado — é uma corrente de
            impactos que afeta toda a comunidade.
          </p>
        </div>

        {/* Cycle boxes */}
        <div className="reveal-stagger flex flex-col lg:flex-row items-stretch gap-0">
          {CYCLE_STEPS.map((step, i) => (
            <div
              key={step.num}
              className="reveal-child flex flex-col lg:flex-row items-center flex-1"
            >
              {/* Card */}
              <div
                className="flex-1 min-w-0 flex flex-col rounded-2xl border-2 p-7 lg:p-8 transition-all duration-300
                  hover:-translate-y-1 hover:shadow-xl relative overflow-hidden group"
                style={{ backgroundColor: step.bg, borderColor: step.border }}
              >
                {/* Decorative number */}
                <span
                  className="absolute -right-2 -top-3 font-display text-[80px] font-bold leading-none select-none pointer-events-none"
                  style={{
                    color: step.color,
                    opacity: 0.06,
                    fontVariationSettings: '"opsz" 72, "wght" 900',
                  }}
                  aria-hidden="true"
                >
                  {step.num}
                </span>

                <div className="text-3xl mb-4">{step.emoji}</div>
                <div className="font-body text-[11px]  tracking-widest uppercase mb-2">
                  Etapa {step.num}
                </div>
                <h3
                  className="font-display text-[18px]  mb-2 leading-tight"
                  style={{
                    fontVariationSettings: '"opsz" 18, "wght" 700',
                  }}
                >
                  {step.label}
                </h3>
                <p className="text-[13px] text-foreground/60 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Arrow connector — desktop only */}
              {i < CYCLE_STEPS.length - 1 && (
                <div
                  className="hidden lg:flex items-center justify-center w-8 flex-shrink-0 mx-1"
                  aria-hidden="true"
                >
                  <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                    <path
                      d="M0 8H20M20 8L13 1M20 8L13 15"
                      stroke="hsl(var(--border))"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}

              {/* Arrow connector — mobile */}
              {i < CYCLE_STEPS.length - 1 && (
                <div
                  className="flex lg:hidden items-center justify-center h-8 flex-shrink-0 my-1"
                  aria-hidden="true"
                >
                  <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
                    <path
                      d="M8 0V20M8 20L1 13M8 20L15 13"
                      stroke="hsl(var(--border))"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Break the cycle CTA */}
        <div className="reveal mt-12 text-center">
          <a
            href="#correto"
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary
              hover:text-primary/80 transition-colors duration-200 group"
          >
            Você pode quebrar este ciclo
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
