"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  HandshakeIcon,
  Eye,
  MapPin,
  Phone,
  Users,
  Award,
  Building2,
  Calendar,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import PillarCard from "@/components/ui/PillarCard";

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

const team = [
  {
    name: "Management Team",
    role: "Leadership & Strategy",
    description:
      "Experienced leadership driving strategic partnerships with global OEMs.",
  },
  {
    name: "Sales Engineers",
    role: "Technical Sales",
    description:
      "Qualified engineers providing expert pre-sales consultation and product selection.",
  },
  {
    name: "Service Engineers",
    role: "Installation & Support",
    description:
      "Skilled technicians ensuring seamless installation, training, and after-sales support.",
  },
  {
    name: "Applications Team",
    role: "Technical Applications",
    description:
      "Specialists who understand your research needs and recommend optimal solutions.",
  },
];

const offices = [
  {
    city: "New Delhi",
    type: "Headquarters",
    address:
      "392, Vardhaman Charve Plaza V, Plot No. 20, KP Commercial Complex, Pitampura, New Delhi-110034",
    phone: "+91-9310001301",
  },
  {
    city: "Bengaluru",
    type: "Regional Office",
    address: "Sales & Service Engineers",
    phone: "+91-9811242491",
  },
  {
    city: "Mumbai",
    type: "Regional Office",
    address: "Sales & Service Engineers",
    phone: "+91-9811242491",
  },
];

const facts = [
  { icon: Building2, label: "Headquartered", value: "New Delhi" },
  { icon: MapPin, label: "Regional Presence", value: "3 Cities" },
  { icon: Users, label: "Team Focus", value: "Sales & Service" },
  { icon: Award, label: "Industry", value: "Semiconductor & Nano" },
  { icon: Calendar, label: "Established", value: "2018" },
  { icon: HandshakeIcon, label: "Partnerships", value: "Global OEMs" },
];

export default function AboutPage() {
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
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-heading mb-6">
              A Young &amp; Dynamic Force in{" "}
              <span className="gradient-text">HiTech Distribution</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl max-w-3xl leading-relaxed">
              AURA offers cutting-edge technology in Nano-Fabrication Equipment,
              Semiconductor Process Equipment, Metrology and alternative source
              Solutions to the Semiconductor Wafer and Electronics Industries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-heading">
                Our <span className="gradient-text">Story</span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  AURA is a young and dynamic company in the distribution of
                  HiTech Equipments. We are committed to maintaining long-term
                  sustainable relationships with our customers by focusing on
                  providing cost effective solutions, high quality value added
                  products and services.
                </p>
                <p>
                  With our headquarters in New Delhi and regional Sales &amp;
                  Service Engineers in Bengaluru and Mumbai, we are authorized
                  representatives for a wide variety of Hi-tech equipment
                  specifically suited to the Semiconductor &amp; Nanotechnology
                  Industry.
                </p>
                <p>
                  We participate in technical seminars, workshops and conferences
                  in close collaboration with our customers as well as experts
                  from our Principals and national institutions, ensuring we stay
                  at the forefront of technology advancements.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {facts.map((fact, i) => (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass rounded-xl p-5 text-center"
                  >
                    <fact.icon className="w-6 h-6 text-[#1898dd] mx-auto mb-3" />
                    <div className="text-gray-900 font-bold text-sm font-heading mb-1">
                      {fact.value}
                    </div>
                    <div className="text-slate-500 text-xs">{fact.label}</div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="What Defines Us"
              subtitle="Our philosophy, commitment, and vision guide every decision we make."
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

      {/* Team Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Our Team"
              subtitle="Qualified professionals dedicated to bridging world-class technology with Indian research."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <AnimatedSection key={member.name} delay={i * 0.1}>
                <div className="glass rounded-2xl p-6 text-center card-hover h-full">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#1898dd]/20 to-slate-100 mx-auto mb-5 flex items-center justify-center">
                    <Users className="w-8 h-8 text-[#1898dd]/80" />
                  </div>
                  <h3 className="text-gray-900 font-bold font-heading mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[#1898dd] text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading
              title="Our Locations"
              subtitle="Serving researchers across India from three strategic locations."
            />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, i) => (
              <AnimatedSection key={office.city} delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 card-hover h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#1898dd]/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-[#1898dd]" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold font-heading">
                        {office.city}
                      </h3>
                      <span className="text-[#1898dd]/80 text-xs font-medium uppercase tracking-wider">
                        {office.type}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {office.address}
                  </p>
                  <a
                    href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                    className="flex items-center gap-2 text-[#1898dd] text-sm hover:text-[#9c27b0] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {office.phone}
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
