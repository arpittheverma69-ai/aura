"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Cpu,
  Heart,
  Atom,
  Smartphone,
  FlaskConical,
  Factory,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const applications = [
  {
    icon: Cpu,
    title: "MEMS",
    subtitle: "Micro-Electro-Mechanical Systems",
    description:
      "Complete fabrication and characterization solutions for MEMS devices including accelerometers, gyroscopes, pressure sensors, and microfluidic chips. Our equipment covers photolithography, thin film deposition, etching, and metrology.",
    products: [
      "Mask Aligners",
      "Spin Coaters",
      "Plasma Etching Systems",
      "Micro Probe Stations",
    ],
    color: "from-[#1898dd]/20 to-[#1898dd]/5",
    href: "/products?category=semiconductor",
  },
  {
    icon: Heart,
    title: "Bio MEMS",
    subtitle: "Biomedical Micro-Systems",
    description:
      "Specialized equipment for fabricating biomedical microdevices — lab-on-chip systems, biosensors, drug delivery devices, and implantable microsystems requiring biocompatible processing.",
    products: [
      "Soft Lithography Tools",
      "Spin Coaters",
      "E-Beam Lithography",
      "Glove Box Units",
    ],
    color: "from-[#9c27b0]/20 to-[#9c27b0]/5",
    href: "/products?category=semiconductor",
  },
  {
    icon: Atom,
    title: "Nanotechnology",
    subtitle: "Nanoscale Research & Fabrication",
    description:
      "Cutting-edge instruments for nanoscale fabrication, characterization, and material synthesis. From e-beam lithography to scanning probe microscopy and nanoparticle growth systems.",
    products: [
      "E-Beam Lithography",
      "Nano-Imprint Lithography",
      "AFM/STM",
      "CNT/Graphene Growth",
    ],
    color: "from-[#1898dd]/15 to-[#9c27b0]/10",
    href: "/products?category=nanotechnology",
  },
  {
    icon: Smartphone,
    title: "Flexible Electronics",
    subtitle: "Next-Gen Flexible Devices",
    description:
      "Equipment and materials for fabricating flexible and printed electronics — organic TFTs, flexible displays, wearable sensors, and printed circuits on polymer substrates.",
    products: [
      "Spin Coating Systems",
      "Electro Spinning",
      "Rotary Coating",
      "Thermal PVD",
    ],
    color: "from-[#1898dd]/10 to-[#1898dd]/20",
    href: "/products?category=nanotechnology",
  },
  {
    icon: FlaskConical,
    title: "Semiconductor R&D",
    subtitle: "Research & Development",
    description:
      "Comprehensive R&D equipment for semiconductor process development — lithography, deposition, etching, annealing, and characterization tools for next-generation device research.",
    products: [
      "Four Point Probes",
      "Hall Measurement",
      "SEM Metrology",
      "RTA Systems",
    ],
    color: "from-[#9c27b0]/15 to-[#1898dd]/15",
    href: "/products?category=semiconductor",
  },
  {
    icon: Factory,
    title: "Production Units",
    subtitle: "Full-Scale Manufacturing",
    description:
      "Production-grade equipment for scaling from R&D to manufacturing — modular process systems, automated coating/developing tracks, and high-throughput furnaces.",
    products: [
      "Modular Process Systems",
      "Coater & Developer",
      "Oxidation Furnaces",
      "Mass Flow Controllers",
    ],
    color: "from-[#1898dd]/10 to-[#9c27b0]/10",
    href: "/products?category=semiconductor",
  },
];

export default function ApplicationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#1898dd] text-sm font-semibold uppercase tracking-widest mb-4 block">
              Applications
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-heading mb-6">
              Solutions by{" "}
              <span className="gradient-text">Industry</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl max-w-3xl leading-relaxed">
              Our products serve diverse research and manufacturing fields.
              Discover how AURA&apos;s equipment portfolio addresses the needs
              of your specific application area.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Application Areas */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {applications.map((app, i) => (
              <AnimatedSection key={app.title} delay={0}>
                <div className="glass rounded-2xl overflow-hidden card-hover group">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Icon/Visual Side */}
                    <div
                      className={`lg:col-span-4 p-8 lg:p-10 bg-gradient-to-br ${app.color} flex flex-col justify-center`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="w-16 h-16 rounded-2xl bg-white border border-black/5 shadow-sm flex items-center justify-center mb-6"
                      >
                        <app.icon className="w-8 h-8 text-[#1898dd]" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-gray-900 font-heading mb-1">
                        {app.title}
                      </h3>
                      <p className="text-slate-600 text-sm">{app.subtitle}</p>
                    </div>

                    {/* Content Side */}
                    <div className="lg:col-span-8 p-8 lg:p-10">
                      <p className="text-slate-600 leading-relaxed mb-6">
                        {app.description}
                      </p>

                      <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                          Key Equipment
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {app.products.map((product) => (
                            <span
                              key={product}
                              className="px-3 py-1.5 rounded-lg bg-white text-slate-700 text-sm border border-black/10 shadow-sm"
                            >
                              {product}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={app.href}
                        className="inline-flex items-center gap-2 text-[#1898dd] text-sm font-semibold hover:text-[#9c27b0] transition-colors group/link"
                      >
                        View Related Products
                        <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#9c27b0]/5 via-[#1898dd]/5 to-[#9c27b0]/5" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
              Not Sure Which Equipment You Need?
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
              Our applications team can help you identify the right instruments
              for your research. Share your requirements and we&apos;ll
              recommend the best solutions.
            </p>
            <Link href="/contact" className="btn-primary text-base px-8 py-3">
              Talk to an Applications Expert
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
