import React, { useState, useEffect, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall } from "lucide-react";
import siteConfig from "../config/siteConfig";

const AC3DModel = lazy(() => import("./AC3DModel"));

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const slides = siteConfig.heroSlides;

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 6500);
    return () => clearInterval(t);
  }, [slides.length]);

  const go = (dir) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  };

  const slide = slides[index];

  const getHref = (cta) => {
    if (cta.href === "whatsapp") {
      return `https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%20Indian%20Refrigeration%2C%20I%27d%20like%20to%20know%20more.`;
    }
    return cta.href;
  };

  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-[92vh] pt-20 md:pt-24 overflow-hidden"
    >
      <div className="ir-frost-overlay absolute inset-0 pointer-events-none" />

      {/* Decorative airflow streaks */}
      <div className="ir-airflow left-[10%] top-[55%]" />
      <div
        className="ir-airflow left-[35%] top-[38%]"
        style={{ animationDelay: "1.2s" }}
      />
      <div
        className="ir-airflow right-[18%] top-[62%]"
        style={{ animationDelay: "2.4s" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-6 items-center py-10 lg:py-6">
        {/* Left: copy + CTA */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.key}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <span
                data-testid="hero-eyebrow"
                className="inline-flex items-center gap-2 text-xs md:text-sm font-bold uppercase tracking-[0.24em] text-sky-600 bg-sky-50 border border-sky-100 rounded-full px-4 py-2 mb-6"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                {slide.eyebrow}
              </span>
              <h1
                data-testid="hero-title"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] text-[#0C4A6E] tracking-tight"
              >
                {slide.title.split(" ").map((w, i, arr) => (
                  <span key={i}>
                    {i === arr.length - 2 || i === arr.length - 1 ? (
                      <span className="ir-text-gradient">{w} </span>
                    ) : (
                      <>{w} </>
                    )}
                  </span>
                ))}
              </h1>
              <p className="mt-6 text-base md:text-lg text-slate-600 max-w-xl leading-relaxed">
                {slide.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={getHref(slide.primaryCta)}
                  data-testid="hero-primary-cta"
                  className="ir-btn inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-cyan-400 text-white px-7 py-4 rounded-full font-bold text-sm shadow-xl shadow-sky-300/50"
                >
                  {slide.primaryCta.label}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={getHref(slide.secondaryCta)}
                  data-testid="hero-secondary-cta"
                  target={
                    slide.secondaryCta.href === "whatsapp" ? "_blank" : undefined
                  }
                  rel="noopener noreferrer"
                  className="ir-btn inline-flex items-center gap-2 bg-white/70 backdrop-blur border border-sky-200 text-[#0C4A6E] px-6 py-4 rounded-full font-bold text-sm hover:border-cyan-300"
                >
                  {slide.secondaryCta.label}
                </a>
                <a
                  href={`tel:${siteConfig.contact.phoneDial}`}
                  data-testid="hero-call-link"
                  className="inline-flex items-center gap-2 text-sky-700 font-semibold text-sm hover:text-sky-900"
                >
                  <PhoneCall className="w-4 h-4" /> {siteConfig.contact.phone}
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* slider controls */}
          <div className="mt-10 flex items-center gap-4">
            <div className="flex gap-2">
              {slides.map((s, i) => (
                <button
                  key={s.key}
                  onClick={() => setIndex(i)}
                  data-testid={`hero-dot-${i}`}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-10 bg-gradient-to-r from-sky-500 to-cyan-400"
                      : "w-4 bg-sky-200 hover:bg-sky-300"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-1 ml-2">
              <button
                type="button"
                onClick={() => go(-1)}
                data-testid="hero-prev"
                aria-label="Previous slide"
                className="w-9 h-9 rounded-full border border-sky-200 bg-white/70 text-sky-700 hover:bg-white flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                data-testid="hero-next"
                aria-label="Next slide"
                className="w-9 h-9 rounded-full border border-sky-200 bg-white/70 text-sky-700 hover:bg-white flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Trust strip */}
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
            {[
              { k: "10k+", v: "Happy Customers" },
              { k: "4.8★", v: "Google Rating" },
              { k: "24/7", v: "Fast Response" },
            ].map((t) => (
              <div key={t.k} className="text-left">
                <div className="font-display text-2xl md:text-3xl font-black text-[#0C4A6E]">
                  {t.k}
                </div>
                <div className="text-xs text-slate-500 font-medium">{t.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 3D AC */}
        <div
          className="relative h-[340px] sm:h-[440px] lg:h-[560px] ir-glass rounded-3xl p-3"
          data-testid="hero-3d-container"
        >
          <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-cyan-300/40 blur-3xl" />
          <div className="absolute -bottom-8 -right-4 w-36 h-36 rounded-full bg-sky-400/30 blur-3xl" />
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-b from-sky-50 via-white to-cyan-50">
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center text-sky-400 text-sm">
                  Loading 3D…
                </div>
              }
            >
              <AC3DModel />
            </Suspense>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-sky-900 font-semibold">
              <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur border border-sky-100">
                Live 3D Preview
              </span>
              <span className="px-3 py-1 rounded-full bg-white/80 backdrop-blur border border-sky-100">
                18°C · Eco Mode
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
