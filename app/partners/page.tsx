"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Globe,
  ArrowRight,
  Handshake,
  Shield,
  TrendingUp,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const partnerBenefits = [
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "We partner with world-leading OEMs located across Europe, North America, and Asia to bring the latest technology to India.",
  },
  {
    icon: Shield,
    title: "Authorized Distribution",
    description:
      "As authorized representatives, we ensure genuine products, warranty support, and direct access to manufacturer expertise.",
  },
  {
    icon: TrendingUp,
    title: "Market Leadership",
    description:
      "Our principals are market leaders in their respective fields, offering proven technology with strong track records.",
  },
];

const partners = [
  {
    name: "Precision Instruments GmbH",
    country: "Germany",
    flag: "🇩🇪",
    specialty: "Photolithography & Mask Aligners",
    description:
      "Leading European manufacturer of precision mask alignment and UV exposure systems.",
  },
  {
    name: "NanoFab Systems Inc.",
    country: "United States",
    flag: "🇺🇸",
    specialty: "E-Beam & Nanoimprint Lithography",
    description:
      "Pioneer in electron beam and nanoimprint lithography systems for nanoscale fabrication.",
  },
  {
    name: "SemiProcess Technologies",
    country: "Japan",
    flag: "🇯🇵",
    specialty: "Plasma Etching & CVD Systems",
    description:
      "Industry leader in plasma etching, reactive ion etching, and CVD deposition equipment.",
  },
  {
    name: "Advanced Metrology Corp",
    country: "South Korea",
    flag: "🇰🇷",
    specialty: "SEM Metrology & Probe Stations",
    description:
      "Specialized in SEM-based metrology tools and precision micro-probe stations.",
  },
  {
    name: "Crystal Wafer Technologies",
    country: "Taiwan",
    flag: "🇹🇼",
    specialty: "Wafers & Substrates",
    description:
      "Major supplier of silicon, III-V compound, and specialty wafers and substrates.",
  },
  {
    name: "PureTarget Materials Ltd",
    country: "United Kingdom",
    flag: "🇬🇧",
    specialty: "Sputter Targets & High Purity Materials",
    description:
      "Supplier of ultra-high purity sputter targets and evaporation materials.",
  },
  {
    name: "VacuumTech Solutions",
    country: "Germany",
    flag: "🇩🇪",
    specialty: "Vacuum Systems & Glove Boxes",
    description:
      "Manufacturer of vacuum evaporation systems and inert atmosphere glove boxes.",
  },
  {
    name: "ThermalProcess Co.",
    country: "United States",
    flag: "🇺🇸",
    specialty: "Furnaces & RTA Systems",
    description:
      "Specialist in high-temperature furnaces and rapid thermal annealing systems.",
  },
];

export default function PartnersPage() {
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
              Our Partners
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-heading mb-6">
              Global OEM{" "}
              <span className="gradient-text">Partnerships</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl max-w-3xl leading-relaxed">
              AURA represents exclusive Principals who are market leaders
              worldwide, bringing their cutting-edge technology and proven
              expertise to Indian researchers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Partner with Us */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Why Our Partnerships Matter"
              subtitle="We carefully select OEM partners who share our commitment to quality, innovation, and customer success."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerBenefits.map((benefit, i) => (
              <AnimatedSection key={benefit.title} delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 card-hover h-full text-center">
                  <div className="w-14 h-14 rounded-xl bg-[#1898dd]/10 flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="w-7 h-7 text-[#1898dd]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 font-heading">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Grid */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Our OEM Partners"
              subtitle="Authorized representatives of leading global manufacturers in scientific instrumentation."
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, i) => (
              <AnimatedSection key={partner.name} delay={Math.min(i * 0.05, 0.3)}>
                <div className="glass rounded-2xl p-6 card-hover h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">{partner.flag}</span>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 font-heading leading-tight">
                        {partner.name}
                      </h3>
                      <span className="text-slate-500 text-xs">
                        {partner.country}
                      </span>
                    </div>
                  </div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#1898dd]/80 bg-[#1898dd]/10 px-3 py-1 rounded-full mb-3 self-start">
                    {partner.specialty}
                  </span>
                  <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                    {partner.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3}>
            <p className="text-center text-slate-500 text-sm mt-10 italic">
              * Partner names shown are representative placeholders. Contact us
              for our complete list of authorized OEM partnerships.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="py-20 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#9c27b0]/5 via-[#1898dd]/5 to-[#9c27b0]/5" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <AnimatedSection>
            <div className="w-16 h-16 rounded-2xl bg-[#1898dd]/10 flex items-center justify-center mx-auto mb-6">
              <Handshake className="w-8 h-8 text-[#1898dd]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-heading">
              Interested in Partnering with AURA?
            </h2>
            <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
              If you&apos;re a global OEM looking to expand into the Indian
              market, we&apos;d love to explore a partnership.
            </p>
            <Link href="/contact" className="btn-primary text-base px-8 py-3">
              Get in Touch
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
