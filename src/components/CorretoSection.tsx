import { Check } from "lucide-react";

const corretos = [
  { title: "Óleo de cozinha", desc: "Deixe esfriar, coloque numa garrafa PET fechada e leve a um ponto de coleta. Muitos supermercados e escolas recebem." },
  { title: "Remédios vencidos", desc: "Farmácias participantes do Programa Descarte Consciente aceitam medicamentos vencidos gratuitamente." },
  { title: "Separação de recicláveis", desc: "Use dois sacos: um para recicláveis limpos e secos (plástico, papel, vidro, metal) e outro para orgânicos e rejeitos." },
  { title: "Pilhas e eletrônicos", desc: "Supermercados, lojas de eletrônicos e postos de coleta municipais têm coletores específicos para esses materiais." },
  { title: "Vaso sanitário", desc: "Só papel higiênico vai no vaso. Tudo mais — lenços, absorventes, fraldas e fio dental — vai no lixo com tampa." },
  { title: "Entulho e terra", desc: "Entre em contato com a prefeitura para agendar coleta de entulho ou leve ao Ecoponto mais próximo." },
];

export function CorretoSection() {
  return (
    <section id="correto" className="py-24" style={{ backgroundColor: "var(--cream)" }}>
      <div className="container">
        <div className="lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-16 items-start">

          {/* Left column — timeline */}
          <div className="mb-12 lg:mb-0 order-2 lg:order-1">
            <div className="relative">
              {/* Vertical connector line */}
              <div
                className="absolute left-5 top-8 bottom-8 w-px"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, hsl(var(--primary)/0.4) 15%, hsl(var(--primary)/0.6) 50%, hsl(var(--primary)/0.4) 85%, transparent)",
                }}
                aria-hidden="true"
              />

              <div className="reveal-stagger space-y-0">
                {corretos.map((c, i) => (
                  <div
                    key={c.title}
                    className="reveal-child group relative flex gap-5 pb-7 last:pb-0"
                  >
                    {/* Step node */}
                    <div
                      className="relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center
                        rounded-full border-2 border-primary/30 bg-primary/10 text-primary
                        transition-all duration-300 group-hover:bg-primary group-hover:border-primary group-hover:text-white
                        group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.4)]"
                    >
                      <Check size={15} strokeWidth={3} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1.5">
                      <div
                        className="font-body text-[11px] font-bold tracking-widest uppercase text-primary mb-1.5"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <h4
                        className="font-display text-[17px] font-bold text-primary mb-1.5 leading-tight"
                        style={{ fontVariationSettings: '"opsz" 18, "wght" 700' }}
                      >
                        {c.title}
                      </h4>
                      <p className="text-[13px] text-foreground/70 leading-relaxed">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — header */}
          <div className="reveal order-1 lg:order-2 lg:sticky lg:top-24 mb-12 lg:mb-0">
            <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary mb-3 block">
              Como Fazer Certo
            </span>
            <h2
              className="font-display text-[clamp(28px,4vw,42px)] font-bold text-foreground mb-5 leading-tight"
              style={{ fontVariationSettings: '"opsz" 48, "wght" 700' }}
            >
              A solução certa para{" "}
              <em className="not-italic italic text-primary">cada situação</em>
            </h2>
            <div className="section-rule w-[100px] mb-5" />
            <p className="text-[16px] text-muted-foreground leading-relaxed">
              Simples de aplicar. Sem precisar de produtos especiais ou muito esforço. Um pequeno gesto que mantém rios limpos e comunidades saudáveis.
            </p>

            {/* Summary badge */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-5 py-3.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary flex-shrink-0">
                <Check size={15} strokeWidth={3} />
              </div>
              <div>
                <div className="text-[13px] font-bold text-primary leading-tight">6 soluções práticas</div>
                <div className="text-[12px] text-foreground/60">Todas gratuitas e acessíveis</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
