"use client";

import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useState } from "react";

export default function Counter({
  num,
  label,
}: {
  num: string;
  label: string;
}) {
  const value = useMotionValue(0);

  // Extract number: "1200+" → 1200
  const target = parseInt(num.replace(/\D/g, ""));

  // Local React state for rendering
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    // Subscribe MotionValue to update React state
    const unsubscribe = value.on("change", (latest) => {
      setDisplay(Math.floor(latest).toLocaleString());
    });

    // Animate the value
    const controls = animate(value, target, {
      duration: 2,
      ease: "easeOut",
    });

    return () => {
      unsubscribe();
      controls.stop();
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
      className="flex flex-col"
    >
      <span className="text-4xl font-extrabold bg-linear-to-r from-[#f9e8b2] via-[#d6b873] to-[#b58f3a] bg-clip-text text-transparent">
        {display}
        {num.includes("+") && "+"}
      </span>

      <span className="text-gray-300 mt-2">{label}</span>
    </motion.div>
  );
}
