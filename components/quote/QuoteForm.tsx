"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Package } from "lucide-react";
import Button from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";
import { fadeInUp } from "@/lib/animations";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: SERVICES[0].title,
    origin: "",
    destination: "",
    weight: "",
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
        className="premium-card flex flex-col items-center justify-center p-12 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle2 className="mb-4 h-16 w-16 text-orange-500" />
        <h3 className="text-2xl font-bold text-navy-950">Quote Request Received!</h3>
        <p className="mt-3 max-w-md text-navy-500">
          Our logistics team will prepare a customized quote and respond within
          24 business hours.
        </p>
      </motion.div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20";

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="premium-card p-6 sm:p-8"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500">
          <Package className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-navy-950">Request a Quote</h2>
          <p className="text-sm text-navy-500">
            Tell us about your shipment and we&apos;ll send a tailored estimate.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="mb-1.5 block text-sm font-medium text-navy-700">
            Full Name *
          </label>
          <input id="q-name" required value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass} placeholder="John Smith" />
        </div>
        <div>
          <label htmlFor="q-email" className="mb-1.5 block text-sm font-medium text-navy-700">
            Email *
          </label>
          <input id="q-email" type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className={inputClass} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="q-phone" className="mb-1.5 block text-sm font-medium text-navy-700">
            Phone *
          </label>
          <input id="q-phone" type="tel" required value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputClass} placeholder="+1 (555) 000-0000" />
        </div>
        <div>
          <label htmlFor="q-company" className="mb-1.5 block text-sm font-medium text-navy-700">
            Company
          </label>
          <input id="q-company" value={form.company} onChange={(e) => update("company", e.target.value)} className={inputClass} placeholder="Your Company" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-service" className="mb-1.5 block text-sm font-medium text-navy-700">
            Service Type *
          </label>
          <select id="q-service" required value={form.service} onChange={(e) => update("service", e.target.value)} className={inputClass}>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="q-origin" className="mb-1.5 block text-sm font-medium text-navy-700">
            Origin *
          </label>
          <input id="q-origin" required value={form.origin} onChange={(e) => update("origin", e.target.value)} className={inputClass} placeholder="City, Country" />
        </div>
        <div>
          <label htmlFor="q-destination" className="mb-1.5 block text-sm font-medium text-navy-700">
            Destination *
          </label>
          <input id="q-destination" required value={form.destination} onChange={(e) => update("destination", e.target.value)} className={inputClass} placeholder="City, Country" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-weight" className="mb-1.5 block text-sm font-medium text-navy-700">
            Estimated Weight / Volume
          </label>
          <input id="q-weight" value={form.weight} onChange={(e) => update("weight", e.target.value)} className={inputClass} placeholder="e.g. 500 kg or 2 TEU containers" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-message" className="mb-1.5 block text-sm font-medium text-navy-700">
            Additional Details
          </label>
          <textarea id="q-message" rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} className={`${inputClass} resize-none`} placeholder="Cargo type, timeline, special requirements..." />
        </div>
      </div>

      <div className="mt-6">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          Submit Quote Request
        </Button>
      </div>
    </motion.form>
  );
}
