import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageSquare,
  ArrowUpRight,
} from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/partners", label: "Partners" },
  { href: "/applications", label: "Applications" },
  { href: "/contact", label: "Contact Us" },
];

const productLinks = [
  { href: "/products?category=semiconductor", label: "Semiconductor Equipment" },
  { href: "/products?category=nanotechnology", label: "Nanotechnology" },
  { href: "/products?category=wafers", label: "Wafers" },
  { href: "/products?category=sputter-targets", label: "Sputter Targets" },
  { href: "/products?category=materials", label: "Materials" },
  { href: "/products?category=resists", label: "Resists" },
];

export default function Footer() {
  return (
    <footer className="relative bg-white border-t border-black/5">
      {/* Gradient top line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#1898dd]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <Image 
                src="/logo.png" 
                alt="AURA Innovative Technologies" 
                width={160} 
                height={50} 
                className="object-contain"
              />
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Bringing world-class scientific equipment to Indian researchers.
              Committed to high-technology instrumentation backed by expert
              services.
            </p>
            <div className="flex gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-black/5 flex items-center justify-center text-slate-500 hover:text-[#1898dd] hover:bg-[#1898dd]/10 transition-all"
                aria-label="LinkedIn"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-black/5 flex items-center justify-center text-slate-500 hover:text-[#1898dd] hover:bg-[#1898dd]/10 transition-all"
                aria-label="Twitter"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="mailto:sales@auraintech.com"
                className="w-10 h-10 rounded-lg bg-black/5 flex items-center justify-center text-slate-500 hover:text-[#1898dd] hover:bg-[#1898dd]/10 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-6 font-heading">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 text-sm hover:text-[#1898dd] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-6 font-heading">
              Products
            </h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 text-sm hover:text-[#1898dd] transition-colors flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-6 font-heading">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-600 text-sm">
                <MapPin className="w-4 h-4 text-[#1898dd] shrink-0 mt-1" />
                <span>
                  392, Vardhaman Charve Plaza V, Pitampura, New Delhi-110034,
                  India
                </span>
              </li>
              <li>
                <a
                  href="tel:+919310001301"
                  className="flex gap-3 text-slate-600 text-sm hover:text-[#1898dd] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#1898dd] shrink-0" />
                  +91-9310001301
                </a>
              </li>
              <li>
                <a
                  href="tel:+919811242491"
                  className="flex gap-3 text-slate-600 text-sm hover:text-[#1898dd] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#1898dd] shrink-0" />
                  +91-9811242491
                </a>
              </li>
              <li>
                <a
                  href="mailto:sales@auraintech.com"
                  className="flex gap-3 text-slate-600 text-sm hover:text-[#1898dd] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1898dd] shrink-0" />
                  sales@auraintech.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">
            © 2018–{new Date().getFullYear()} AURA Innovative Technologies.
            All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Precision Instrumentation for Tomorrow&apos;s Research
          </p>
        </div>
      </div>
    </footer>
  );
}
