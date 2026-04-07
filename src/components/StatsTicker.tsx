const TICKER_ITEMS = [
  { stat: "80%", label: "dos rios urbanos contaminados por resíduos domésticos" },
  { stat: "1 litro", label: "de óleo contamina 25.000 litros de água potável" },
  { stat: "40%", label: "do lixo reciclável vai ao aterro por separação incorreta" },
  { stat: "30 anos", label: "para metais de pilhas deixarem de contaminar o solo" },
  { stat: "200 mil t", label: "de medicamentos descartados incorretamente por ano no Brasil" },
  { stat: "35 mi", label: "de brasileiros sem acesso a esgoto tratado" },
  { stat: "ODS 6", label: "Água Limpa e Saneamento para todos até 2030" },
  { stat: "R$1 bi", label: "gasto anualmente em desentupimentos de redes de esgoto" },
];

const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

export function StatsTicker() {
  return (
    <div
      className="relative overflow-hidden bg-primary py-3.5 border-y border-primary-glow/20"
      aria-label="Dados ambientais"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10"
        style={{ background: "linear-gradient(to right, hsl(var(--primary)), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10"
        style={{ background: "linear-gradient(to left, hsl(var(--primary)), transparent)" }}
      />

      {/* Ticker track — duplicated for seamless loop */}
      <div
        className="flex animate-marquee whitespace-nowrap w-max"
        aria-hidden="true"
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2.5 px-7">
            <span
              className="font-display text-[14px] font-bold text-primary-foreground"
              style={{ fontVariationSettings: '"opsz" 18, "wght" 800' }}
            >
              {item.stat}
            </span>
            <span className="text-[13px] text-primary-foreground/70 font-body">
              {item.label}
            </span>
            <span className="text-primary-glow/60 text-[10px] ml-2" aria-hidden="true">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
