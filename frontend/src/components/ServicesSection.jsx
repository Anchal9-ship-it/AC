import React from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Settings,
  Droplets,
  Sparkles,
  CalendarCheck,
  Refrigerator,
} from "lucide-react";
import siteConfig from "../config/siteConfig";

const ICONS = {
  Wrench,
  Settings,
  Droplets,
  Sparkles,
  CalendarCheck,
  Refrigerator,
};

const ServicesSection = () => {
  const sizes = ["", "", "", "", "", ""];

  return (
    <section
      id="services"
      data-testid="services-section"
      className="relative py-20 md:py-28 ir-frost-bg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
              Services
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
              Cool again in <span className="ir-text-gradient">under 2 hours.</span>
            </h2>
          </div>
          <p className="text-slate-600 md:max-w-sm text-sm md:text-base">
            Certified technicians, genuine spares, transparent pricing — every
            time. We carry a 90-day service warranty across all jobs.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {siteConfig.services.map((s, i) => {
            const Icon = ICONS[s.icon] || Wrench;
            const isFeature = i === 0;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`ir-card ${sizes[i]} rounded-3xl p-7 md:p-8 flex flex-col justify-between overflow-hidden ${
                  isFeature
                    ? "bg-gradient-to-br from-[#082F49] via-sky-900 to-[#0C4A6E] text-white border border-cyan-400/20 shadow-[0_20px_60px_-20px_rgba(14,165,233,0.4)]"
                    : "ir-glass"
                }`}
                data-testid={`service-card-${s.id}`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      isFeature
                        ? "bg-cyan-400/20 text-cyan-300"
                        : "bg-sky-50 text-sky-600"
                    }`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3
                    className={`mt-6 font-display font-bold ${
                      isFeature
                        ? "text-3xl md:text-4xl"
                        : "text-xl md:text-2xl text-[#0C4A6E]"
                    }`}
                  >
                    {s.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm md:text-base ${
                      isFeature ? "text-sky-100/90" : "text-slate-600"
                    }`}
                  >
                    {s.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`Hi, I need ${s.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`service-book-${s.id}`}
                    className={`text-sm font-bold ${
                      isFeature
                        ? "text-cyan-300 hover:text-white"
                        : "text-sky-700 hover:text-sky-900"
                    }`}
                  >
                    Book now →
                  </a>
                  {isFeature && (
                    <span className="ml-auto text-[10px] font-bold uppercase tracking-widest bg-cyan-400 text-sky-900 px-3 py-1 rounded-full">
                      Most Booked
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
