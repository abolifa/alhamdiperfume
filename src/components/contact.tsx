"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Smartphone } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full py-32 bg-[#0a0a0a] overflow-hidden text-white"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black opacity-70" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0)_70%)] blur-[160px]" />

      <div className="relative container mx-auto max-w-6xl px-6">
        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16
            bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a]
            bg-clip-text text-transparent"
        >
          تواصل معنا
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              يسعدنا التواصل معكم والإجابة على استفساراتكم. فريق شركة الحامدي
              جاهز دائماً لخدمتكم وتقديم أفضل الحلول في عالم العطور ومواد
              الزينة.
            </p>

            {/* INFO ITEMS */}
            <div className="space-y-6">
              {/* PHONE */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/10 border border-white/20">
                  <Phone className="w-5 h-5 text-[#f9e8b2]" />
                </div>
                <a
                  dir="ltr"
                  href="tel:+218926050115"
                  className="text-gray-300 text-xl hover:text-white transition"
                >
                  +218 92 605 0115
                </a>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/10 border border-white/20">
                  <Smartphone className="w-5 h-5 text-[#f9e8b2]" />
                </div>
                <a
                  dir="ltr"
                  href="tel:+905415315747"
                  className="text-gray-300 text-xl hover:text-white transition"
                >
                  +905 415 315 747
                </a>
              </div>

              {/* EMAIL */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/10 border border-white/20">
                  <Mail className="w-5 h-5 text-[#f9e8b2]" />
                </div>
                <a
                  href="mailto:info@alhamdiperfume.com"
                  className="text-gray-300 text-xl hover:text-white transition"
                >
                  info@alhamdiperfume.com.ly
                </a>
              </div>

              {/* LOCATION */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/10 border border-white/20">
                  <MapPin className="w-5 h-5 text-[#f9e8b2]" />
                </div>
                <span className="text-gray-300 text-xl">طرابلس، ليبيا</span>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="text-gray-300 mb-1 block">الاسم الكامل</label>
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-[#d6b873]/20 text-white focus:border-[#d6b873] outline-none transition"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-1 block">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-[#d6b873]/20 text-white focus:border-[#d6b873] outline-none transition"
              />
            </div>

            <div>
              <label className="text-gray-300 mb-1 block">الرسالة</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-[#d6b873]/20 text-white focus:border-[#d6b873] outline-none transition"
              ></textarea>
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full py-3 rounded-xl bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a] text-black font-semibold text-lg shadow-lg hover:opacity-90 transition"
            >
              إرسال
            </motion.button>
          </motion.form>
        </div>

        {/* MAP (OPTIONAL) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 w-full h-[300px] rounded-2xl overflow-hidden border border-white/10"
        >
          <iframe
            src="https://www.google.com/maps?q=Tripoli+Libya&output=embed"
            className="w-full h-full"
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
