"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Building2 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ContactForm from "@/components/ui/ContactForm";

const offices = [
  {
    city: "New Delhi",
    type: "Headquarters",
    icon: Building2,
    address:
      "392, Vardhaman Charve Plaza V, Plot No. 20, KP Commercial Complex, Pitampura, New Delhi-110034, India",
    phone: "+91-9310001301",
    email: "sales@auraintech.com",
  },
  {
    city: "Bengaluru",
    type: "Regional Office",
    icon: MapPin,
    address: "Sales & Service Engineers — Bengaluru, Karnataka, India",
    phone: "+91-9811242491",
    email: "sales@auraintech.com",
  },
  {
    city: "Mumbai",
    type: "Regional Office",
    icon: MapPin,
    address: "Sales & Service Engineers — Mumbai, Maharashtra, India",
    phone: "+91-9811242491",
    email: "sales@auraintech.com",
  },
];

export default function ContactPage() {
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
              Contact Us
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 font-heading mb-6">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h1>
            <p className="text-slate-600 text-lg md:text-xl max-w-3xl leading-relaxed">
              Whether you need a product quote, technical consultation, or
              after-sales support — our team is ready to assist you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Form - Wider */}
            <AnimatedSection direction="left" className="lg:col-span-3">
              <div className="glass rounded-2xl p-8 md:p-10">
                <h2 className="text-2xl font-bold text-gray-900 font-heading mb-2">
                  Get in Touch
                </h2>
                <p className="text-slate-600 text-sm mb-8">
                  Fill out the form and our team will get back to you within 24
                  hours.
                </p>
                <ContactForm />
              </div>
            </AnimatedSection>

            {/* Contact Info Sidebar */}
            <AnimatedSection
              direction="right"
              delay={0.2}
              className="lg:col-span-2"
            >
              <div className="space-y-6">
                {/* Quick Contact */}
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 font-heading mb-4">
                    Quick Contact
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="tel:+919310001301"
                      className="flex items-center gap-3 text-slate-600 hover:text-[#1898dd] transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1898dd]/10 flex items-center justify-center group-hover:bg-[#1898dd]/20 transition-colors">
                        <Phone className="w-5 h-5 text-[#1898dd]" />
                      </div>
                      <div>
                        <p className="text-gray-900 text-sm font-medium">
                          +91-9310001301
                        </p>
                        <p className="text-xs text-slate-500">Primary</p>
                      </div>
                    </a>
                    <a
                      href="tel:+919811242491"
                      className="flex items-center gap-3 text-slate-600 hover:text-[#1898dd] transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1898dd]/10 flex items-center justify-center group-hover:bg-[#1898dd]/20 transition-colors">
                        <Phone className="w-5 h-5 text-[#1898dd]" />
                      </div>
                      <div>
                        <p className="text-gray-900 text-sm font-medium">
                          +91-9811242491
                        </p>
                        <p className="text-xs text-slate-500">Secondary</p>
                      </div>
                    </a>
                    <a
                      href="mailto:sales@auraintech.com"
                      className="flex items-center gap-3 text-slate-600 hover:text-[#1898dd] transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#1898dd]/10 flex items-center justify-center group-hover:bg-[#1898dd]/20 transition-colors">
                        <Mail className="w-5 h-5 text-[#1898dd]" />
                      </div>
                      <div>
                        <p className="text-gray-900 text-sm font-medium">
                          sales@auraintech.com
                        </p>
                        <p className="text-xs text-slate-500">Email</p>
                      </div>
                    </a>
                    <div className="flex items-center gap-3 text-slate-600">
                      <div className="w-10 h-10 rounded-lg bg-[#1898dd]/10 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-[#1898dd]" />
                      </div>
                      <div>
                        <p className="text-gray-900 text-sm font-medium">
                          Mon – Sat, 9 AM – 6 PM
                        </p>
                        <p className="text-xs text-slate-500">Business Hours (IST)</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="glass rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 font-heading mb-4">
                    Head Office
                  </h3>
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-[#1898dd] shrink-0 mt-0.5" />
                    <p className="text-slate-600 text-sm leading-relaxed">
                      392, Vardhaman Charve Plaza V, Plot No. 20, KP Commercial
                      Complex, Pitampura, New Delhi-110034, India
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-gray-900 text-center font-heading mb-12">
              Our <span className="gradient-text">Offices</span>
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, i) => (
              <AnimatedSection key={office.city} delay={i * 0.1}>
                <div className="glass rounded-2xl p-8 card-hover h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#1898dd]/10 flex items-center justify-center">
                      <office.icon className="w-6 h-6 text-[#1898dd]" />
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold font-heading text-lg">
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
                  <div className="space-y-2">
                    <a
                      href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#1898dd] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {office.phone}
                    </a>
                    <a
                      href={`mailto:${office.email}`}
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-[#1898dd] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      {office.email}
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden border border-black/10 h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.953787935687!2d77.14399081507!3d28.6977287824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03d7b4c0e0e7%3A0x1234567890abcdef!2sPitampura%2C%20New%20Delhi%2C%20Delhi%20110034!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AURA Innovative Technologies - New Delhi Office Location"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
