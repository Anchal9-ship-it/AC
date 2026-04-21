import React, { useState, useEffect } from "react";
import { Menu, X, Snowflake, CalendarCheck } from "lucide-react";
import siteConfig from "../config/siteConfig";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-2xl bg-white/75 border-b border-sky-100 shadow-[0_10px_40px_-20px_rgba(14,165,233,0.3)]"
          : "backdrop-blur-md bg-white/30"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#home"
          data-testid="brand-link"
          className="flex items-center gap-2 group"
        >
          <span className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-sky-400 to-cyan-300 flex items-center justify-center shadow-[0_8px_24px_-8px_rgba(14,165,233,0.6)] group-hover:rotate-12 transition-transform">
            <Snowflake className="w-5 h-5 text-white" strokeWidth={2.4} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display font-black text-[15px] md:text-base text-[#0C4A6E] tracking-tight">
              Indian Refrigeration
            </span>
            <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-500">
              Sector 31 · Noida
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {siteConfig.navigation.map((n) => (
            <a
              key={n.href}
              href={n.href}
              data-testid={`nav-${n.label.toLowerCase()}`}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-[#0C4A6E] rounded-full hover:bg-sky-50 transition"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            data-testid="navbar-book-btn"
            className="ir-btn hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-cyan-400 text-white px-5 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-sky-300/40"
          >
            <CalendarCheck className="w-4 h-4" />
            Book Service
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            data-testid="mobile-menu-toggle"
            className="md:hidden w-10 h-10 rounded-xl border border-sky-200 bg-white/70 backdrop-blur flex items-center justify-center text-sky-700"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden border-t border-sky-100 bg-white/95 backdrop-blur-xl"
        >
          <div className="px-6 py-4 flex flex-col">
            {siteConfig.navigation.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${n.label.toLowerCase()}`}
                className="py-3 text-base font-semibold text-slate-700 border-b border-sky-50"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 text-center bg-gradient-to-r from-sky-500 to-cyan-400 text-white py-3 rounded-full font-bold"
            >
              Book Service
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
