"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { INQUIRY_TYPES } from "@/lib/contact-constants";
import { fadeInUp } from "@/lib/animations";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    inquiry: INQUIRY_TYPES[0],
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <motion.div
        className="flex flex-col items-center justify-center rounded-2xl border border-navy-100 bg-white p-12 text-center shadow-xl shadow-navy-950/5"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle2 className="mb-4 h-16 w-16 text-orange-500" />
        <h3 className="text-2xl font-bold text-navy-950">Message Sent!</h3>
        <p className="mt-3 max-w-sm text-navy-500">
          Thank you for reaching out. Our team will get back to you within 24
          business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              company: "",
              inquiry: INQUIRY_TYPES[0],
              message: "",
            });
          }}
          className="mt-6 text-sm font-semibold text-orange-500 hover:underline"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-navy-100 bg-white p-6 shadow-xl shadow-navy-950/5 sm:p-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
    >
      <h2 className="text-xl font-bold text-navy-950 sm:text-2xl">
        Send Us a Message
      </h2>
      <p className="mt-2 text-sm text-navy-500">
        Fill out the form below and we&apos;ll respond promptly.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-700">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="John Smith"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-700">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy-700">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="+1 (555) 000-0000"
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy-700">
            Company
          </label>
          <input
            id="company"
            type="text"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="Your Company"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry" className="mb-1.5 block text-sm font-medium text-navy-700">
            Inquiry Type *
          </label>
          <select
            id="inquiry"
            required
            value={form.inquiry}
            onChange={(e) => update("inquiry", e.target.value)}
            className="w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-700">
            Message *
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            className="w-full resize-none rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            placeholder="Tell us about your logistics needs..."
          />
        </div>
      </div>

      <div className="mt-6">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          Send Message
        </Button>
      </div>
    </motion.form>
  );
}
