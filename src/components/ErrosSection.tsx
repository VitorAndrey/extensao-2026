const erros = [
  { emoji: "🍳", title: "Óleo de cozinha na pia", desc: "Um litro de óleo gruda nas paredes das tubulações, entope a rede e contamina rios quando chega ao sistema de esgoto." },
  { emoji: "💊", title: "Remédios vencidos no lixo ou vaso", desc: "Medicamentos liberam substâncias químicas que a ETA não consegue filtrar, contaminando a água de abastecimento." },
  { emoji: "🍕", title: "Restos de comida com recicláveis", desc: "Orgânicos misturados com papel, plástico e vidro tornam todo o material impróprio para reciclagem." },
  { emoji: "🔋", title: "Pilhas e baterias no lixo comum", desc: "Contêm chumbo, mercúrio e cádmio — metais que contaminam o solo por décadas se jogados no aterro." },
  { emoji: "🧻", title: "Lenços e fraldas no vaso sanitário", desc: 'Mesmo lenços "descartáveis" não se dissolvem na água. Entopem bueiros e chegam inteiros aos rios.' },
  { emoji: "🪴", title: "Terra e entulho no lixo doméstico", desc: "Resíduos de construção e jardinagem danificam caminhões de coleta e não podem ir para o aterro comum." },
];

export function ErrosSection() {
  return (
    <section id="erros" className="py-24 bg-rich-black grain-overlay overflow-hidden">
      <div className="container">
        <div className="lg:grid lg:grid-cols-[0.9fr_1.6fr] lg:gap-16 items-start">

          {/* Left column — header */}
          <div className="reveal mb-12 lg:mb-0 lg:sticky lg:top-[68px]">
            {/* Big decorative number */}
            <div
              aria-hidden="true"
              className="font-display font-bold leading-none select-none pointer-events-none mb-2"
              style={{
                fontSize: "clamp(100px,16vw,180px)",
                color: "white",
                opacity: 0.03,
                fontVariationSettings: '"opsz" 72, "wght" 900',
                lineHeight: 0.85,
              }}
            >
              06
            </div>

            <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary-glow mb-3 block">
              Erros Comuns
            </span>
            <h2
              className="font-display text-[clamp(28px,4vw,42px)] font-bold text-white mb-5 leading-tight"
              style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
            >
              Hábitos que causam mais impacto do que parece
            </h2>
            <div
              className="w-16 h-[2px] mb-5"
              style={{ background: "hsl(var(--primary-glow) / 0.5)" }}
            />
            <p className="text-[16px] text-white/50 leading-relaxed max-w-[380px]">
              Sem julgamento — a maioria dessas práticas é fruto de falta de informação, não de descuido.
            </p>
          </div>

          {/* Right column — list */}
          <div className="reveal-stagger">
            {erros.map((e, i) => (
              <div
                key={e.title}
                className="reveal-child group flex gap-5 py-5 border-t transition-all duration-300"
                style={{
                  borderColor: "rgba(255,255,255,0.07)",
                }}
                onMouseEnter={(ev) => {
                  (ev.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.18)";
                }}
                onMouseLeave={(ev) => {
                  (ev.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
                }}
              >
                {/* Number */}
                <span
                  className="font-body text-[14px] font-bold mt-1 w-6 flex-shrink-0"
                  style={{ color: "hsl(var(--primary-glow))" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-xl leading-none">{e.emoji}</span>
                    <h4
                      className="font-display text-[16px] font-bold text-white/90 leading-tight"
                      style={{ fontVariationSettings: '"opsz" 16, "wght" 700' }}
                    >
                      {e.title}
                    </h4>
                  </div>
                  <p className="text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {e.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* Last border */}
            <div className="h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
