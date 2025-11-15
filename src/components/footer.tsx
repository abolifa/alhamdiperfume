"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Instagram, Facebook, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#050505] text-white pt-20 pb-10 overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-[#0a0a0a] opacity-70" />
      <div className="absolute bottom-10 right-1/3 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,255,255,0.10)_0%,rgba(0,0,0,0)_70%)] blur-[150px]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative container mx-auto max-w-7xl px-6"
      >
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-14">
          {/* BRAND */}
          <div>
            <h3
              className="text-3xl font-extrabold mb-4 
               bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a]
               bg-clip-text text-transparent"
            >
              شركة الحامدي
            </h3>

            <p className="text-gray-400 leading-relaxed max-w-sm">
              شركة الحامدي لاستيراد العطور ومواد الزينة — فخامة، جودة، وجاذبية
              تلائم الذوق الرفيع.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-2xl font-bold mb-4 text-[#f9e8b2]">
              روابط سريعة
            </h4>

            <ul className="space-y-3 text-gray-300 text-lg">
              <li>
                <a href="#hero" className="hover:text-white transition">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#vision" className="hover:text-white transition">
                  رؤيتنا وقيمنا
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-white transition">
                  قصتنا
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-2xl font-bold mb-4 text-[#f9e8b2]">
              معلومات التواصل
            </h4>

            <div className="space-y-4 text-gray-300 text-lg">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#f9e8b2]" />
                <a
                  dir="ltr"
                  href="tel:+218926050115"
                  className="hover:text-white transition"
                >
                  +218 92 605 0115
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#f9e8b2]" />
                <a
                  dir="ltr"
                  href="tel:+905415315747"
                  className="hover:text-white transition"
                >
                  +905 415 315 747
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#f9e8b2]" />
                <a
                  href="mailto:info@alhamdiperfume.com.ly"
                  className="hover:text-white transition"
                >
                  info@alhamdiperfume.com.ly
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#f9e8b2]" />
                <span>طرابلس، ليبيا</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* SOCIALS */}
          <div className="flex items-center gap-5">
            <a
              href="#"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              <Instagram className="w-5 h-5 text-[#f9e8b2]" />
            </a>
            <a
              href="#"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              <Facebook className="w-5 h-5 text-[#f9e8b2]" />
            </a>
            <a
              href="#"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition"
            >
              <Globe className="w-5 h-5 text-[#f9e8b2]" />
            </a>
          </div>

          {/* COPYRIGHT */}
          <p className="text-gray-400 text-sm text-center md:text-right">
            © {new Date().getFullYear()} شركة الحامدي — جميع الحقوق محفوظة.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
