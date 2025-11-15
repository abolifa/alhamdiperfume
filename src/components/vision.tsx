"use client";

import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section
      id="vision"
      className="relative w-full py-32 bg-[#0a0a0a] text-white overflow-hidden"
    >
      {/* SOFT BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-linear-to-b from-black via-transparent to-black opacity-60" />
      <div className="absolute top-1/3 right-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,255,255,0.12)_0%,rgba(0,0,0,0)_70%)] blur-[140px] opacity-40" />

      <div className="relative container mx-auto max-w-6xl px-6">
        {/* HEADER */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-16
            bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a]
            bg-clip-text text-transparent"
        >
          رؤيتنا وقيمنا
        </motion.h2>

        {/* GRID CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* CARD 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition"
          >
            <h3 className="text-2xl font-bold mb-4 text-[#f9e8b2]">
              الجودة أولاً
            </h3>
            <p className="text-gray-300 leading-relaxed">
              نلتزم بتقديم منتجات عالية الجودة من أفضل الماركات العالمية، ونحرص
              على اعتماد المعايير التي تضمن رضا العملاء وثقتهم.
            </p>
          </motion.div>

          {/* CARD 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition"
          >
            <h3 className="text-2xl font-bold mb-4 text-[#f9e8b2]">
              رؤيتنا المستقبلية
            </h3>
            <p className="text-gray-300 leading-relaxed">
              نعمل على توسيع شراكاتنا واستيراد أفضل العطور ومواد التجميل في
              السوق الليبي. رؤيتنا هي بناء علامة رائدة تُعرف بالفخامة والمصداقية
              والابتكار.
            </p>
          </motion.div>

          {/* CARD 3 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition"
          >
            <h3 className="text-2xl font-bold mb-4 text-[#f9e8b2]">
              علاقتنا مع العملاء
            </h3>
            <p className="text-gray-300 leading-relaxed">
              نولي اهتماماً كبيراً بتجربة عملائنا عبر توفير خدمات راقية
              واحترافية، ودعم مستمر لضمان أفضل تجربة ممكنة.
            </p>
          </motion.div>
        </div>

        {/* FUTURE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="mt-24 text-center max-w-3xl mx-auto"
        >
          <h3 className="text-3xl font-bold mb-4 text-[#f9e8b2]">
            خططنا القادمة
          </h3>
          <p className="text-gray-300 text-lg leading-relaxed">
            نعمل حالياً على بناء مجموعة متنوعة من العطور ومواد الزينة، والتي
            سيتم الإعلان عنها قريباً. تابع صفحتنا لمعرفة أحدث المنتجات
            والابتكارات التي سنقدمها للسوق الليبي.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
