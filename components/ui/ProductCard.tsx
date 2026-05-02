"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import Link from "next/link";

interface ProductCardProps {
  name: string;
  category: string;
  description: string;
  icon: string;
  index: number;
}

export default function ProductCard({
  name,
  category,
  description,
  icon,
  index,
}: ProductCardProps) {
  const IconComponent =
    (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[icon] ||
    LucideIcons.Box;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      className="glass rounded-2xl p-6 card-hover group flex flex-col h-full"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-[#1898dd]/10 flex items-center justify-center shrink-0 group-hover:bg-[#1898dd]/20 transition-colors">
          <IconComponent className="w-6 h-6 text-[#1898dd]" />
        </div>
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1898dd]/80 mb-1 block">
            {category}
          </span>
          <h3 className="text-base font-bold text-gray-900 font-heading leading-tight">
            {name}
          </h3>
        </div>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
        {description}
      </p>
      <Link
        href="/contact"
        className="inline-flex items-center gap-2 text-[#1898dd] text-sm font-semibold hover:text-[#9c27b0] transition-colors group/link"
      >
        Enquire Now
        <LucideIcons.ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}
