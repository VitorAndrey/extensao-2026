import { Droplets, Waves, Recycle, Bug } from "lucide-react";

const problems = [
  {
    icon: Droplets,
    title: "Saneamento sobrecarregado",
    desc: "Óleo, restos de comida e fraldas jogados no vaso entopem redes de esgoto, causando refluxo e contaminando a água tratada que chega à sua torneira.",
  },
  {
    icon: Waves,
    title: "Rios e solos contaminados",
    desc: "Pilhas, medicamentos e produtos químicos descartados no lixo comum liberam metais pesados que infiltram no solo e chegam aos lençóis freáticos.",
  },
  {
    icon: Recycle,
    title: "Reciclagem que não recicla",
    desc: "Materiais recicláveis misturados com resíduos orgânicos ou gordurosos não podem ser processados e vão direto para o aterro.",
  },
  {
    icon: Bug,
    title: "Riscos à saúde pública",
    desc: "Acúmulo de resíduos irregulares cria focos de dengue, leptospirose e outras doenças que afetam toda a comunidade.",
  },
];

export function ProblemaSection() {
  return (
    <section id="problema" className="py-24 overflow-hidden" style={{ backgroundColor: "var(--cream)" }}>
      <div className="container">
        {/* Header */}
        <div className="reveal mb-16 max-w-[600px]">
          <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary mb-3 block">
            O Problema
          </span>
          <h2
            className="font-display text-[clamp(28px,4vw,44px)] font-bold text-foreground mb-4"
            style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
          >
            Por que o descarte incorreto é{" "}
            <em className="not-italic italic text-primary">um problema de todos?</em>
          </h2>
          <div className="section-rule my-4 w-[120px]" />
          <p className="text-[17px] text-muted-foreground leading-relaxed">
            Não é só questão de "sujar a rua". Cada resíduo no lugar errado tem uma consequência
            concreta na saúde, no meio ambiente e no seu bolso.
          </p>
        </div>

        {/* Cards */}
        <div className="reveal-stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className="reveal-child group relative overflow-hidden flex flex-col h-full rounded-2xl border border-border bg-card p-7
                transition-all duration-300 glow-hover cursor-default"
            >
              {/* Decorative number */}
              <span
                className="pointer-events-none absolute -right-1 -top-3 font-display font-bold leading-none select-none"
                aria-hidden="true"
                style={{
                  fontSize: "88px",
                  color: "hsl(var(--primary))",
                  opacity: 0.055,
                  fontVariationSettings: '"opsz" 72, "wght" 900',
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary
                transition-transform duration-300 group-hover:scale-110">
                <p.icon size={22} />
              </div>

              <div
                className="font-body text-[11px] font-bold tracking-widest uppercase text-primary mb-2"
              >
                {String(i + 1).padStart(2, "0")}
              </div>

              <h3
                className="font-display text-[18px] font-bold text-foreground mb-2.5 leading-tight"
                style={{ fontVariationSettings: '"opsz" 18, "wght" 700' }}
              >
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
