import React from "react";
import { motion } from "framer-motion";
import siteConfig from "../config/siteConfig";

const HowItWorksSection = () => {
  return (
    <section
      data-testid="how-it-works-section"
      className="relative py-20 md:py-28 ir-frost-bg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
            Four steps. <span className="ir-text-gradient">Zero hassle.</span>
          </h2>
        </motion.div>

        <div className="mt-14 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-10 left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-sky-200 via-cyan-400 to-sky-200" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative">
            {siteConfig.howItWorks.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative flex flex-col items-center text-center"
                data-testid={`step-${s.step}`}
              >
                <div className="relative">
                  <span className="absolute inset-0 rounded-full bg-cyan-400/40 blur-xl animate-pulse" />
                  <div className="relative w-20 h-20 rounded-full bg-white border border-sky-200 flex items-center justify-center font-display text-3xl font-black text-[#0C4A6E] shadow-[0_12px_40px_-10px_rgba(14,165,233,0.45)]">
                    {s.step}
                  </div>
                </div>
                <h3 className="mt-6 font-display text-xl md:text-2xl font-bold text-[#0C4A6E]">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-[200px]">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
