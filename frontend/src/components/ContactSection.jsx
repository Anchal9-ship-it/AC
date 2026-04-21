import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { toast } from "sonner";
import siteConfig from "../config/siteConfig";

const SERVICE_OPTIONS = [
  "AC Installation",
  "AC Repair",
  "Gas Refilling",
  "AC Cleaning",
  "AMC Plan",
  "Fridge / Freezer",
  "Buy New AC",
  "Accessories",
];

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICE_OPTIONS[0],
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please fill in your name and phone number.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(
        `${siteConfig.api.base}${siteConfig.api.bookings}`,
        form,
      );
      toast.success("Booking received! We'll call you within 10 minutes.");
      setDone(true);
      setForm({
        name: "",
        phone: "",
        email: "",
        service: SERVICE_OPTIONS[0],
        message: "",
      });
    } catch (err) {
      toast.error("Couldn't send booking. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
              Contact
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-black text-[#0C4A6E] leading-tight">
              Let's get you <span className="ir-text-gradient">cool again.</span>
            </h2>
            <p className="mt-4 text-slate-600 text-base md:text-lg max-w-lg">
              Fill the form and we'll call you within 10 minutes during working
              hours. Or reach us directly — whichever's faster for you.
            </p>

            <div className="mt-8 space-y-4 max-w-lg">
              <a
                href={`tel:${siteConfig.contact.phoneDial}`}
                data-testid="contact-call-link"
                className="ir-card ir-glass rounded-2xl p-5 flex items-center gap-4 block"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center text-white">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-sky-500 font-bold">
                    Call us
                  </div>
                  <div className="font-display text-lg font-bold text-[#0C4A6E]">
                    {siteConfig.contact.phone}
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-link"
                className="ir-card ir-glass rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center text-white">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-emerald-600 font-bold">
                    WhatsApp
                  </div>
                  <div className="font-display text-lg font-bold text-[#0C4A6E]">
                    Chat now · instant reply
                  </div>
                </div>
              </a>

              <div className="ir-glass rounded-2xl p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-sky-500 font-bold">
                    Visit our store
                  </div>
                  <div className="text-sm font-semibold text-[#0C4A6E] mt-0.5">
                    {siteConfig.contact.address.line1}
                    <br />
                    {siteConfig.contact.address.line2}, {siteConfig.contact.address.pin}
                  </div>
                </div>
              </div>

              <div className="ir-glass rounded-2xl p-5 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-sky-500 font-bold">
                    Hours
                  </div>
                  <div className="text-sm font-semibold text-[#0C4A6E] mt-0.5">
                    {siteConfig.contact.hours}
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="ir-glass rounded-2xl p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-sky-500 font-bold">
                    Email
                  </div>
                  <div className="text-sm font-semibold text-[#0C4A6E] mt-0.5">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            onSubmit={submit}
            data-testid="booking-form"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="ir-glass rounded-[2rem] p-7 md:p-10 h-fit"
          >
            <h3 className="font-display text-2xl md:text-3xl font-black text-[#0C4A6E]">
              Book your service
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Free quote. No obligation.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  placeholder="Your full name"
                  data-testid="form-name"
                  className="mt-1.5 w-full bg-white/60 border border-sky-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 rounded-xl px-4 py-3 text-[#0C4A6E] placeholder:text-slate-400 outline-none transition"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-sky-600">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    required
                    placeholder="+91 98765 43210"
                    data-testid="form-phone"
                    className="mt-1.5 w-full bg-white/60 border border-sky-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 rounded-xl px-4 py-3 text-[#0C4A6E] placeholder:text-slate-400 outline-none transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-sky-600">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    data-testid="form-email"
                    className="mt-1.5 w-full bg-white/60 border border-sky-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 rounded-xl px-4 py-3 text-[#0C4A6E] placeholder:text-slate-400 outline-none transition"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Service needed
                </label>
                <select
                  name="service"
                  value={form.service}
                  onChange={onChange}
                  data-testid="form-service"
                  className="mt-1.5 w-full bg-white/60 border border-sky-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 rounded-xl px-4 py-3 text-[#0C4A6E] outline-none transition"
                >
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-sky-600">
                  Message (optional)
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  placeholder="Describe your issue or requirement…"
                  data-testid="form-message"
                  className="mt-1.5 w-full bg-white/60 border border-sky-200 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100 rounded-xl px-4 py-3 text-[#0C4A6E] placeholder:text-slate-400 outline-none transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                data-testid="form-submit"
                className="ir-btn w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-cyan-400 text-white font-bold py-4 rounded-2xl shadow-xl shadow-sky-300/40 disabled:opacity-70"
              >
                {loading ? (
                  "Sending…"
                ) : done ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Booked! We'll call shortly
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Book Free Visit
                  </>
                )}
              </button>
              <p className="text-xs text-slate-400 text-center">
                By submitting, you agree to be contacted about your booking.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
