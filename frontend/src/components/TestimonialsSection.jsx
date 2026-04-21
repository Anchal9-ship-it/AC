import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import siteConfig from "../config/siteConfig";

const TestimonialsSection = () => {
  return (
    <section
      data-testid="testimonials-section"
      className="relative py-20 md:py-28 ir-frost-bg"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div className="max-w-2xl">
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
              Testimonials
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
              Loved by <span className="ir-text-gradient">10,000+ Noida homes.</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="font-bold text-[#0C4A6E]">4.8</span>
            <span>· Google Reviews</span>
          </div>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="ir-card ir-glass rounded-3xl p-6 flex flex-col"
              data-testid={`testimonial-${i}`}
            >
              <Quote className="w-7 h-7 text-cyan-400" />
              <div className="mt-3 flex">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-700 leading-relaxed flex-1">
                “{t.text}”
              </p>
              <div className="mt-5 pt-4 border-t border-sky-100">
                <div className="font-display font-bold text-[#0C4A6E]">
                  {t.name}
                </div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
