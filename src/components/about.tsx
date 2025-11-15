"use client";

import { motion } from "framer-motion";
import Counter from "./counter";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full min-h-[120dvh] py-28 md:py-40 overflow-hidden bg-[#0d0d0d] text-white"
    >
      <div className="absolute inset-0 bg-linear-to-b from-black via-[#111] to-black opacity-80" />

      <div className="relative container mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="flex flex-col justify-center"
        >
          <h2
            className="text-4xl md:text-5xl font-extrabold leading-tight mb-6
            bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a]
            bg-clip-text text-transparent"
          >
            عن شركة الحامدي
          </h2>

          <p className="text-lg text-gray-300 leading-relaxed max-w-xl mb-8">
            نحن في شركة الحامدي نسعى لتقديم أفضل العطور ومواد الزينة من أشهر
            العلامات العالمية، مع التزام بالجودة والفخامة التي تليق بذوقك.
            رؤيتنا هي الجمع بين الأناقة والجاذبية وتوفير تجربة عطرية استثنائية.
          </p>

          <a
            href="#contact"
            className="px-8 flex items-center justify-center py-3 rounded-xl bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a] text-black font-semibold text-lg shadow-lg hover:opacity-90 transition"
          >
            تواصل معنا
          </a>
        </motion.div>

        <div className="relative flex items-center justify-center">
          <div className="absolute w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,255,255,0.18)_55%,rgba(255,255,255,0)_70%)] blur-[120px]" />
          <motion.img
            src="/images/about-bottle.webp"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 10 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
            className="relative w-[350px] md:w-[420px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>
      <div className="relative z-10 mt-24 grid grid-cols-2 md:grid-cols-4 gap-10 text-center px-6">
        <Counter num="10+" label="عاماً من الخبرة" />
        <Counter num="1200+" label="عميل موثوق" />
        <Counter num="350+" label="منتج مميز" />
        <Counter num="20+" label="علامة عالمية" />
      </div>
    </section>
  );
}
