// NOTE: Verify these YouTube IDs before publishing.
// Search on YouTube in PT-BR for: "como separar o lixo reciclagem", "descarte correto resíduos", "poluição rios descarte"
// Use official channels (government, NGOs, universities) and replace IDs as needed.
const VIDEOS = [
  {
    id: "xNYZQpT6aB0",
    title: "Como separar o SEU LIXO em CASA !",
    channel: "Canal Educativo",
    duration: "—",
    description: "Aprenda o passo a passo correto para separar o lixo em casa.",
  },
  {
    id: "sfa-jnXtA84",
    title: "O QUE NUNCA TE CONTARAM SOBRE O LIXO",
    channel: "Nostalgia Animado",
    duration: "—",
    description: "Conheça fatos surpreendentes sobre o destino dos resíduos que você descarta.",
  },
  {
    id: "iWr22_H3PUk",
    title: "Descarte correto de pilhas, baterias e medicamentos",
    channel: "Educação Ambiental",
    duration: "—",
    description: "Entenda a importância de descartar corretamente resíduos perigosos.",
  },
];

export function VideoSection() {
  return (
    <section id="aprenda" className="py-24 bg-rich-black grain-overlay">
      <div className="container">
        {/* Header */}
        <div className="reveal mb-14 text-center">
          <span
            className="text-[11px] font-bold tracking-[0.1em] uppercase mb-3 block"
            style={{ color: "hsl(var(--impact-glow))" }}
          >
            Aprenda Mais
          </span>
          <h2
            className="font-display text-[clamp(28px,4vw,44px)] font-bold text-white mb-4"
            style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
          >
            Veja como funciona{" "}
            <em
              className="not-italic"
              style={{
                background: "linear-gradient(135deg, hsl(var(--primary-glow)) 0%, hsl(142,85%,78%) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              na prática
            </em>
          </h2>
          <p className="text-white/55 text-[17px] max-w-[480px] mx-auto leading-relaxed">
            Vídeos em português sobre reciclagem, saneamento e impacto ambiental urbano.
          </p>
        </div>

        {/* Video grid */}
        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {VIDEOS.map((video) => (
            <div
              key={video.id}
              className="reveal-child group rounded-2xl overflow-hidden flex flex-col h-full border border-zinc-800
                bg-white/3 transition-all duration-300 hover:border-white/20
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:-translate-y-1.5"
            >
              {/* iframe */}
              <div className="aspect-video w-full overflow-hidden bg-black/40">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&modestbranding=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  className="h-full w-full"
                />
              </div>

              {/* Card footer */}
              <div className="p-5 flex-1">
                <div className="flex items-center justify-between mb-2.5">
                  <span
                    className="text-[11px] font-semibold"
                    style={{ color: "hsl(var(--impact-glow))" }}
                  >
                    {video.channel}
                  </span>
                  <span className="text-[11px] text-white/30 font-mono tracking-wide">
                    {video.duration}
                  </span>
                </div>
                <h3
                  className="font-display text-[15px] font-bold text-white leading-snug mb-1.5"
                  style={{ fontVariationSettings: '"opsz" 16, "wght" 700' }}
                >
                  {video.title}
                </h3>
                <p className="text-[13px] text-white/45 leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* YouTube disclaimer */}
        <p className="reveal mt-8 text-center text-[12px] text-white/25">
          Os vídeos são exibidos via YouTube e pertencem aos seus respectivos canais.
        </p>
      </div>
    </section>
  );
}
