"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { BOOKING_SLOTS, BOOKING_TYPES } from "@/lib/platform-features-constants";
import { fadeInUp } from "@/lib/animations";

export default function BookingSystem() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: BOOKING_TYPES[0] as string,
    date: "",
    slot: BOOKING_SLOTS[0] as string,
    notes: "",
  });

  const inputClass =
    "w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20";

  if (submitted) {
    return (
      <motion.div
        className="premium-card mx-auto flex max-w-md flex-col items-center p-12 text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <CheckCircle2 className="mb-4 h-16 w-16 text-orange-500" />
        <h3 className="text-2xl font-bold text-navy-950">Booking Confirmed!</h3>
        <p className="mt-3 text-navy-500">
          Your {form.type.toLowerCase()} is scheduled for {form.date} at{" "}
          {form.slot}. A confirmation email has been sent to {form.email}.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="premium-card mx-auto max-w-2xl p-6 sm:p-8"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-navy-950">
        <CalendarCheck className="h-5 w-5 text-orange-500" />
        Schedule a Session
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Full Name
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Email
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Phone
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
            placeholder="+91 ..."
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Session Type
          </label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className={inputClass}
          >
            {BOOKING_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Preferred Date
          </label>
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-navy-700">
            Time Slot
          </label>
          <select
            value={form.slot}
            onChange={(e) => setForm({ ...form, slot: e.target.value })}
            className={inputClass}
          >
            {BOOKING_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-medium text-navy-700">
          Additional Notes
        </label>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className={inputClass}
          placeholder="Share project details or questions..."
        />
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
      >
        Confirm Booking
      </button>
    </motion.form>
  );
}
