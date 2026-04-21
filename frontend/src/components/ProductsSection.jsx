import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  AirVent,
  Square,
  LayoutGrid,
  Workflow,
  Network,
} from "lucide-react";
import siteConfig from "../config/siteConfig";

const ICONS = {
  split: AirVent,
  window: Square,
  cassette: LayoutGrid,
  duct: Workflow,
  vrf: Network,
};

const GRADIENTS = {
  split: "from-sky-400 via-cyan-300 to-blue-400",
  window: "from-cyan-300 via-sky-400 to-blue-500",
  cassette: "from-indigo-300 via-sky-400 to-cyan-300",
  duct: "from-teal-300 via-cyan-400 to-sky-500",
  vrf: "from-sky-500 via-blue-500 to-indigo-500",
};

const ProductsSection = () => {
  const waHref = (name) =>
    `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
      `Hi, I'd like to enquire about ${name}.`,
    )}`;

  return (
    <section
      id="products"
      data-testid="products-section"
      className="relative py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
            Our Products
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
            Every AC, for every <span className="ir-text-gradient">space.</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            From cozy bedrooms to showrooms and offices — authorised dealer for
            Daikin, LG, Voltas, Blue Star, Hitachi & more.
          </p>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {siteConfig.products.map((p, i) => {
            const Icon = ICONS[p.id] || AirVent;
            const grad = GRADIENTS[p.id] || GRADIENTS.split;
            return (
              <motion.a
                key={p.id}
                href={waHref(p.name)}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`product-card-${p.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className={`ir-card group ir-glass rounded-3xl p-5 flex flex-col ${
                  i === 0 ? "lg:row-span-2" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl aspect-[4/3] bg-gradient-to-br ${grad}`}
                >
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_50%)]" />
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/30 blur-3xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon
                      className="w-28 h-28 text-white drop-shadow-[0_10px_30px_rgba(8,47,73,0.35)] group-hover:scale-110 transition-transform duration-500"
                      strokeWidth={1.3}
                    />
                  </div>
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-[0.18em] bg-white/85 backdrop-blur text-sky-700 px-2.5 py-1 rounded-full border border-white/50">
                    {p.id}
                  </span>
                </div>
                <div className="mt-5 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-[#0C4A6E]">
                      {p.name}
                    </h3>
                    <span className="w-9 h-9 rounded-full bg-sky-50 group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-cyan-400 flex items-center justify-center text-sky-600 group-hover:text-white transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-sky-500">
                    {p.specs}
                  </p>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-sky-100 flex items-center justify-between text-sm">
                  <span className="text-slate-400 font-medium">
                    Instant quote on WhatsApp
                  </span>
                  <span className="font-bold text-[#0C4A6E] group-hover:text-sky-600 transition">
                    Enquire Now →
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
