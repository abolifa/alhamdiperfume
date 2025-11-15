"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden bg-black text-white"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
      >
        <img src="/hero/bg-3.jpg" className="w-full h-full object-cover" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/40 to-black/90" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-white/5 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_60%,rgba(0,0,0,0.6)_100%)]" />
        </div>
      </motion.div>
      <motion.img
        src="/hero/leaf.png"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 0.25 }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        className="absolute -left-10 -bottom-10 w-64"
        style={{ opacity: 0 }}
      />

      <div className="relative z-20 container mx-auto px-6 h-full flex flex-col justify-center">
        <motion.img
          src="/meta/logo-text.png"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-78 mb-2"
        />
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-5xl font-bold leading-[1.2] max-w-2xl"
        >
          شركة الحامدي
          <br />
          لاستيراد العطور ومواد الزينة
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-lg mt-6 max-w-xl text-gray-200"
        >
          عطور راقية، مظهر فخم، وجاذبية تأسر الأنفاس — اكتشف مجموعتنا المختارة
          من العطور العالمية ومواد الزينة المميزة.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex gap-4 mt-8"
        >
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-lg font-semibold"
          >
            تواصل معنا
          </a>
          <a
            href="#about"
            className="px-6 py-3 rounded-lg border border-white/40 hover:bg-white/10 text-lg font-semibold"
          >
            تعرّف علينا
          </a>
        </motion.div>
      </div>

      <div
        className="absolute right-[5%] top-1/3 w-[500px] h-[500px] 
  bg-[radial-gradient(circle,rgba(255,255,255,0.25)_0%,rgba(255,255,255,0)_70%)] 
  blur-[120px] opacity-40"
      ></div>
    </section>
  );
}
