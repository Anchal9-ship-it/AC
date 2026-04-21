import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Award,
  IndianRupee,
  ShieldCheck,
  MapPin,
  HeartHandshake,
} from "lucide-react";
import siteConfig from "../config/siteConfig";

const ICONS = { Zap, Award, IndianRupee, ShieldCheck, MapPin, HeartHandshake };

const WhyChooseUsSection = () => {
  return (
    <section
      data-testid="why-choose-us-section"
      className="relative py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
            Noida's most trusted <span className="ir-text-gradient">cooling experts.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {siteConfig.whyChooseUs.map((f, i) => {
            const Icon = ICONS[f.icon] || ShieldCheck;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="ir-card ir-glass rounded-3xl p-7 md:p-8 flex items-start gap-5"
                data-testid={`feature-${i}`}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-sky-300/40 flex-shrink-0">
                  <Icon className="w-6 h-6" strokeWidth={2.2} />
                </div>
                <div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-[#0C4A6E]">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
