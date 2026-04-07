import { useState, useEffect } from "react";
import { Recycle, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#problema", label: "O Problema" },
  { href: "#erros", label: "Erros Comuns" },
  { href: "#correto", label: "Como Fazer Certo" },
  { href: "#impacto", label: "Impacto" },
  { href: "#aprenda", label: "Vídeos" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 bg-black/50 right-0 z-50 flex h-[60px] items-center justify-between px-6 transition-all duration-500",
          isScrolled
            ? "backdrop-blur-sm border-b border-zinc-700"
            : "backdrop-blur-md border-b border-zinc-700",
        )}
      >
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 group"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110">
            <Recycle size={16} />
          </span>
          <span
            className="font-display text-[17px] font-bold text-white"
            style={{ fontVariationSettings: '"opsz" 18, "wght" 800' }}
          >
            Descarte Consciente
          </span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-white hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Button size="sm" className="hidden sm:inline-flex" asChild>
            <a href="#cta">Quero fazer minha parte</a>
          </Button>

          {/* Hamburger */}
          <button
            className="flex lg:hidden items-center justify-center w-9 h-9 text-white/80 hover:text-white
              transition-colors duration-200"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#050d07] flex flex-col justify-center items-center gap-8 transition-all duration-300",
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-display text-[clamp(24px,6vw,36px)] font-bold text-white/80 hover:text-white
              transition-all duration-200 hover:tracking-wide"
            style={{
              fontVariationSettings: '"opsz" 36, "wght" 700',
              transitionDelay: menuOpen ? `${i * 60}ms` : "0ms",
              transform: menuOpen ? "translateY(0)" : "translateY(20px)",
              opacity: menuOpen ? 1 : 0,
            }}
          >
            {link.label}
          </a>
        ))}
        <Button size="lg" className="mt-4" asChild>
          <a href="#cta" onClick={() => setMenuOpen(false)}>
            Quero fazer minha parte
          </a>
        </Button>
      </div>
    </>
  );
}
