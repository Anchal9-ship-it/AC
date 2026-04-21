import React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Radio,
  Waves,
  Wrench,
  Shield,
} from "lucide-react";
import siteConfig from "../config/siteConfig";

const ICONS = {
  remote: Radio,
  hose: Waves,
  adapter: Wrench,
  cover: Shield,
};

const GRADIENTS = {
  remote: "from-cyan-300 via-sky-400 to-blue-400",
  hose: "from-sky-400 via-cyan-300 to-teal-300",
  adapter: "from-blue-400 via-sky-500 to-cyan-400",
  cover: "from-indigo-300 via-sky-400 to-cyan-300",
};

const ShopSection = () => {
  const waHref = (name, price) =>
    `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
      `Hi, I'd like to buy ${name} (listed at ${price}).`,
    )}`;

  return (
    <section
      id="shop"
      data-testid="shop-section"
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
            Accessories Shop
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
            Genuine parts. <span className="ir-text-gradient">Same-day delivery.</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            Tap any product to enquire instantly on WhatsApp. We confirm stock,
            share photos and arrange delivery in Noida within the same day.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {siteConfig.accessories.map((a, i) => {
            const Icon = ICONS[a.id] || Radio;
            const grad = GRADIENTS[a.id] || GRADIENTS.remote;
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                data-testid={`shop-card-${a.id}`}
                className="ir-card group ir-glass rounded-3xl p-4 flex flex-col"
              >
                <div
                  className={`relative overflow-hidden rounded-2xl aspect-square bg-gradient-to-br ${grad}`}
                >
                  <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-white/30 blur-2xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Icon
                      className="w-20 h-20 text-white drop-shadow-[0_8px_20px_rgba(8,47,73,0.35)] group-hover:scale-110 transition-transform duration-500"
                      strokeWidth={1.4}
                    />
                  </div>
                  <span className="absolute top-3 right-3 text-xs font-black bg-white/90 backdrop-blur text-sky-700 px-3 py-1.5 rounded-full shadow-lg">
                    {a.price}
                  </span>
                </div>
                <div className="mt-4 flex-1 flex flex-col">
                  <h3 className="font-display text-base md:text-lg font-bold text-[#0C4A6E] leading-snug">
                    {a.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {a.description}
                  </p>
                  <a
                    href={waHref(a.name, a.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`shop-enquire-${a.id}`}
                    className="ir-btn mt-4 inline-flex items-center justify-center gap-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-xl"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
