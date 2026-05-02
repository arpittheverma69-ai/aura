"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Loader2 } from "lucide-react";

const productOptions = [
  "Semiconductor Equipment",
  "Nanotechnology",
  "High Purity Materials",
  "Wafers",
  "Sputter Targets",
  "Resists",
  "Other",
];

export default function ContactForm() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">(
    "idle"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormState("sent");
    setTimeout(() => {
      setFormState("idle");
      setFormData({ name: "", email: "", phone: "", product: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClasses =
    "w-full bg-white border border-black/10 rounded-lg px-4 py-3 text-gray-900 placeholder-slate-400 focus:outline-none focus:border-[#1898dd]/50 focus:ring-1 focus:ring-[#1898dd]/20 transition-all text-sm shadow-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClasses}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@institution.edu"
            className={inputClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91-XXXXXXXXXX"
            className={inputClasses}
          />
        </div>
        <div>
          <label
            htmlFor="contact-product"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Product of Interest
          </label>
          <select
            id="contact-product"
            name="product"
            value={formData.product}
            onChange={handleChange}
            className={`${inputClasses} appearance-none cursor-pointer`}
          >
            <option value="">Select a category</option>
            {productOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-700 mb-2"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your requirements..."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <AnimatePresence mode="wait">
        {formState === "sent" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3 text-[#1898dd] font-semibold py-3"
          >
            <CheckCircle className="w-5 h-5" />
            Thank you! We&apos;ll get back to you shortly.
          </motion.div>
        ) : (
          <motion.button
            type="submit"
            disabled={formState === "sending"}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full justify-center text-base disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {formState === "sending" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </form>
  );
}
