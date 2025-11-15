"use client";

import { motion } from "framer-motion";

export default function StoryTimeline() {
  return (
    <section
      id="story"
      className="relative w-full py-40 bg-black text-white overflow-hidden"
    >
      {/* BACKGROUND VIGNETTE */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-[#111] to-black opacity-80" />

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 text-5xl md:text-6xl font-extrabold text-center mb-24
          bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a]
          bg-clip-text text-transparent"
      >
        رحلتنا
      </motion.h2>

      <div className="relative container mx-auto max-w-5xl px-6">
        {/* GOLDEN VERTICAL LINE */}
        <motion.div
          initial={{ height: 0 }}
          whileInView={{ height: "100%" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute right-1/2 translate-x-1/2 top-0 w-1 bg-linear-to-b from-[#f9e8b2] via-[#d6b873] to-[#a4792c] shadow-[0_0_20px_#d6b873]"
        />

        {/* TIMELINE ITEMS */}
        <div className="relative space-y-32 z-10">
          {/* ITEM 1 */}
          <TimelineItem
            title="فكرة البداية"
            desc="انطلقت الحامدي من رؤية تهدف إلى تقديم مفهوم جديد للفخامة في عالم العطور داخل السوق الليبي."
          />

          {/* ITEM 2 */}
          <TimelineItem
            title="تأسيس الهوية"
            desc="تم العمل على تحديد هوية العلامة، اختيار الموردين الموثوقين، وبناء أسلوب جمالي يعكس الفخامة والتميز."
          />

          {/* ITEM 3 */}
          <TimelineItem
            title="توسّع العلاقات"
            desc="بدأت الشركة في بناء شبكة تعاون مع علامات عالمية رائدة لضمان منتجات ذات جودة عالية."
          />

          {/* ITEM 4 */}
          <TimelineItem
            title="رحلة مستمرة"
            desc="نستعد لإطلاق مجموعتنا الخاصة من العطور الراقية التي ستقدم تجربة جديدة لعشاق الروائح الفاخرة."
          />
        </div>
      </div>
    </section>
  );
}

/* TIMELINE ITEM COMPONENT */
function TimelineItem({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1 }}
      className="relative flex flex-col items-center text-center"
    >
      {/* GLOWING DOT */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-8 h-8 rounded-full bg-linear-to-br from-[#f9e8b2] to-[#b58f3a] shadow-[0_0_20px_#d6b873]"
      />

      {/* CONTENT */}
      <h3 className="mt-6 text-3xl font-bold text-[#f9e8b2]">{title}</h3>
      <p className="mt-3 text-gray-300 max-w-xl">{desc}</p>
    </motion.div>
  );
}
