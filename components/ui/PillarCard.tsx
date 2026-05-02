"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface PillarCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function PillarCard({
  icon: Icon,
  title,
  description,
  index,
}: PillarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="glass rounded-2xl p-8 card-hover gradient-border group"
    >
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1898dd]/20 to-[#9c27b0]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-7 h-7 text-[#1898dd]" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 font-heading">
          {title}
        </h3>
        <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
      </div>
    </motion.div>
  );
}
