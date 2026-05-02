"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Atom,
  Gem,
  CircleDot,
  Target,
  TestTubes,
  Lightbulb,
  HandshakeIcon,
  Eye,
  ChevronRight,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import StatBlock from "@/components/ui/StatBlock";
import PillarCard from "@/components/ui/PillarCard";

const categories = [
  {
    icon: Cpu,
    title: "Semiconductor Equipment",
    description:
      "Photolithography, etching, deposition, and metrology tools for wafer fabrication.",
    href: "/products?category=semiconductor",
    count: "23+",
  },
  {
    icon: Atom,
    title: "Nanotechnology",
    description:
      "E-beam lithography, nanoimprint, SPM, and nanoparticle growth systems.",
    href: "/products?category=nanotechnology",
    count: "6+",
  },
  {
    icon: Gem,
    title: "High Purity Materials",
    description:
      "Ultra-pure elements, alloys, evaporation materials, and crucibles.",
    href: "/products?category=materials",
    count: "3+",
  },
  {
    icon: CircleDot,
    title: "Wafers",
    description:
      "Silicon, III-V compound, oxide, quartz, glass, and epitaxial wafers.",
    href: "/products?category=wafers",
    count: "6+",
  },
  {
    icon: Target,
    title: "Sputter Targets",
    description:
      "Element, rare earth, and alloy targets in 99.9%–99.999% purity.",
    href: "/products?category=sputter-targets",
    count: "3+",
  },
  {
    icon: TestTubes,
    title: "Resists",
    description:
      "E-beam resists (PMMA), positive and negative tone photoresists.",
    href: "/products?category=resists",
    count: "3+",
  },
];

const pillars = [
  {
    icon: Lightbulb,
    title: "Our Philosophy",
    description:
      "Key to our success is the philosophy to represent exclusive Principals who are market leaders worldwide and distributing only scientific equipments and materials with a strong reputation for quality and service support.",
  },
  {
    icon: HandshakeIcon,
    title: "Our Commitment",
    description:
      "To provide efficient sales and service support to all our customers in India. Team of qualified Sales & Service Engineers at AURA has both experience and capability to provide pre & after sales support to our customers.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To grow continuously and represent specialized companies pioneers in the field of scientific equipments, driving innovation in semiconductor and nanotechnology research across India.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="absolute inset-0 hero-grid" />

        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1898dd]/5 rounded-full blur-3xl" />
        <div className="absolute top-20 right-20 w-[300px] h-[300px] bg-[#9c27b0]/5 rounded-full blur-3xl animate-float" />

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 left-[15%] w-2 h-2 rounded-full bg-[#1898dd]/40"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[40%] right-[20%] w-3 h-3 rounded-full bg-[#9c27b0]/20"
        />
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[30%] left-[25%] w-1.5 h-1.5 rounded-full bg-[#1898dd]/30"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1898dd]/10 border border-[#1898dd]/20 text-[#1898dd] text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-[#1898dd] animate-pulse" />
              Scientific Equipment Distribution — India
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6 font-heading"
          >
            Bringing{" "}
            <span className="gradient-text">World-Class</span>
            <br />
            Scientific Equipment to{" "}
            <span className="gradient-text">Indian Researchers</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Partnered with world-leading OEMs to deliver cutting-edge
            instrumentation for MEMS, Nanotechnology, Semiconductors &amp;
            Advanced Materials research.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/products" className="btn-primary text-base px-8 py-3">
              Explore Products
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="btn-secondary text-base px-8 py-3">
              Request a Quote
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-slate-500 text-xs uppercase tracking-widest">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-slate-300 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 rounded-full bg-[#1898dd]" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative py-16 bg-slate-50 border-y border-black/5">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatBlock value={100} suffix="+" label="Products" />
            <StatBlock value={3} label="Cities" />
            <StatBlock value={2018} label="Since" prefix="" />
            <StatBlock value={6} label="Product Categories" />
          </div>
        </div>
      </section>

      {/* ===== PHILOSOPHY PILLARS ===== */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="What Drives Us"
              subtitle="Our core values shape every partnership, every installation, and every relationship we build."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, i) => (
              <PillarCard
                key={pillar.title}
                icon={pillar.icon}
                title={pillar.title}
                description={pillar.description}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCT CATEGORIES ===== */}
      <section className="py-24 relative bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Our Product Range"
              subtitle="Comprehensive scientific equipment across six core categories — from semiconductor fabrication to nanoscale materials."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <AnimatedSection key={cat.title} delay={i * 0.08}>
                <Link
                  href={cat.href}
                  className="glass rounded-2xl p-8 card-hover group block h-full"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 rounded-xl bg-[#1898dd]/10 flex items-center justify-center group-hover:bg-[#1898dd]/20 transition-colors">
                      <cat.icon className="w-7 h-7 text-[#1898dd]" />
                    </div>
                    <span className="text-xs font-bold text-[#1898dd]/80 bg-[#1898dd]/10 px-3 py-1 rounded-full">
                      {cat.count}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 font-heading">
                    {cat.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[#1898dd] text-sm font-semibold group-hover:gap-3 transition-all">
                    View Products
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WELCOME / ABOUT PREVIEW ===== */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="text-[#1898dd] text-sm font-semibold uppercase tracking-widest mb-4 block">
                About AURA
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading leading-tight">
                Facilitating Access to the Most{" "}
                <span className="gradient-text">Sophisticated Equipment</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                AURA Innovative Technologies is here to assist and facilitate the
                end users to acquire the most sophisticated and latest scientific
                equipment from our Principals located all over the world. We are
                committed to bring High Technology Instrumentation to the doorsteps
                of Scientists and Researchers in India, backed by committed
                Services.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                AURA has partnered up with leading OEM&apos;s in the field of HiTech
                Equipments to support the needs of Academic Researchers and
                Scientists in India. The fields of application include MEMS, Bio
                MEMS, Nanotechnology, Advanced materials, Micro fluidics, Flexible
                Electronics and more.
              </p>
              <Link
                href="/about"
                className="btn-secondary"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden border border-black/10 aspect-[4/3] bg-gradient-to-br from-slate-100 to-white flex items-center justify-center shadow-sm">
                  {/* Abstract tech visual */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="absolute inset-0 hero-grid opacity-50" />
                    <div className="relative flex flex-col items-center gap-6">
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#1898dd]/20 to-[#9c27b0]/5 flex items-center justify-center border border-[#1898dd]/20 shadow-sm">
                        <Atom className="w-12 h-12 text-[#1898dd]" />
                      </div>
                      <div className="flex gap-4">
                        {[Cpu, Gem, Target].map((Icon, i) => (
                          <motion.div
                            key={i}
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: i * 0.5,
                            }}
                            className="w-14 h-14 rounded-xl bg-white flex items-center justify-center border border-black/5 shadow-sm"
                          >
                            <Icon className="w-6 h-6 text-slate-500" />
                          </motion.div>
                        ))}
                      </div>
                      <p className="text-slate-500 text-xs uppercase tracking-widest font-semibold">
                        Precision • Innovation • Quality
                      </p>
                    </div>
                  </div>
                </div>
                {/* Decorative glow */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#1898dd]/10 rounded-full blur-2xl" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#9c27b0]/5 via-[#1898dd]/5 to-[#9c27b0]/5" />
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
              Ready to Equip Your Lab?
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
              Our team of qualified engineers is ready to help you find the perfect
              instrumentation for your research needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary text-base px-8 py-3">
                Talk to a Specialist
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/products"
                className="btn-secondary text-base px-8 py-3"
              >
                Browse Full Catalog
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== PARTNER TICKER (Placeholder) ===== */}
      <section className="py-12 border-t border-b border-black/5 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-6">
          <p className="text-center text-slate-500 text-xs uppercase tracking-widest">
            Authorized Representatives of Leading Global OEMs
          </p>
        </div>
        <div className="relative">
          <div className="flex animate-ticker gap-16 whitespace-nowrap">
            {[
              "Partner OEM 1",
              "Partner OEM 2",
              "Partner OEM 3",
              "Partner OEM 4",
              "Partner OEM 5",
              "Partner OEM 6",
              "Partner OEM 7",
              "Partner OEM 8",
              "Partner OEM 1",
              "Partner OEM 2",
              "Partner OEM 3",
              "Partner OEM 4",
              "Partner OEM 5",
              "Partner OEM 6",
              "Partner OEM 7",
              "Partner OEM 8",
            ].map((name, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-gray-800 font-heading font-bold text-lg"
              >
                <div className="w-8 h-8 rounded bg-white border border-black/5 flex items-center justify-center text-xs text-slate-500 shadow-sm">
                  {name.split(" ").pop()}
                </div>
                {name}
              </div>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none" />
        </div>
      </section>
    </>
  );
}
