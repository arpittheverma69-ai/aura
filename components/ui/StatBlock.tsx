"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatBlockProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

export default function StatBlock({
  value,
  suffix = "",
  prefix = "",
  label,
  duration = 2,
}: StatBlockProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = value / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center px-6 py-4"
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2 font-heading">
        {prefix}
        {count}
        {suffix}
      </div>
      <div className="text-slate-400 text-sm uppercase tracking-widest font-medium">
        {label}
      </div>
    </motion.div>
  );
}
