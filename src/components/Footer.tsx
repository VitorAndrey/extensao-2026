import { Recycle } from "lucide-react";

const SECTION_LINKS = [
  { href: "#problema", label: "O Problema" },
  { href: "#erros", label: "Erros Comuns" },
  { href: "#correto", label: "Como Fazer Certo" },
  { href: "#impacto", label: "Impacto Positivo" },
  { href: "#aprenda", label: "Aprenda Mais" },
  { href: "#cta", label: "Fazer minha parte" },
];

export function Footer() {
  return (
    <footer className="bg-[#050d07] border-t border-zinc-800 px-6 pt-16 pb-8">
      <div className="container">
        {/* 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 pb-12 border-b border-zinc-800">

          {/* Column 1 — Brand */}
          <div>
            <a href="#" className="inline-flex items-center gap-2.5 mb-4 group">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                <Recycle size={16} />
              </span>
              <span
                className="font-display text-[16px] font-bold text-white"
                style={{ fontVariationSettings: '"opsz" 18, "wght" 800' }}
              >
                Descarte Consciente
              </span>
            </a>
            <p className="text-[13px] text-white/40 leading-relaxed max-w-[260px]">
              Projeto de conscientização ambiental sobre descarte correto de resíduos, reciclagem
              e saneamento básico.
            </p>
            <p className="mt-4 text-[12px] text-white/25">
              Informações sem fins comerciais.
            </p>
          </div>

          {/* Column 2 — Navigation */}
          <div>
            <h4
              className="font-display text-[13px] font-bold text-white/60 uppercase tracking-widest mb-5"
              style={{ fontVariationSettings: '"opsz" 12, "wght" 700' }}
            >
              Seções
            </h4>
            <ul className="space-y-3">
              {SECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/45 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — ODS 6 badge */}
          <div>
            <h4
              className="font-display text-[13px] font-bold text-white/60 uppercase tracking-widest mb-5"
              style={{ fontVariationSettings: '"opsz" 12, "wght" 700' }}
            >
              Comprometimento
            </h4>
            <div className="rounded-xl border border-blue-400/20 bg-blue-500/6 p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">💧</span>
                <div>
                  <div
                    className="font-display text-[18px] font-bold text-blue-300"
                    style={{ fontVariationSettings: '"opsz" 18, "wght" 800' }}
                  >
                    ODS 6
                  </div>
                  <div className="text-[11px] text-blue-300/60 font-semibold uppercase tracking-wide">
                    Agenda 2030 · ONU
                  </div>
                </div>
              </div>
              <p className="text-[13px] text-blue-200/50 leading-relaxed">
                Água Potável e Saneamento — garantir disponibilidade e gestão sustentável da água e
                saneamento para todos.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 text-center">
          <p className="text-[12px] text-white/20">
            © 2025 Descarte Consciente · Projeto educacional sem fins comerciais · Feito com propósito
          </p>
        </div>
      </div>
    </footer>
  );
}
