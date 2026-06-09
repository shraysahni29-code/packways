"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Headphones } from "lucide-react";
import { CONTACT_INFO, OFFICE_LOCATIONS } from "@/lib/contact-constants";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    content: CONTACT_INFO.phone,
    href: CONTACT_INFO.phoneHref,
  },
  {
    icon: Mail,
    title: "Email",
    content: CONTACT_INFO.email,
    href: CONTACT_INFO.emailHref,
  },
  {
    icon: Headphones,
    title: "Sales",
    content: CONTACT_INFO.salesEmail,
    href: CONTACT_INFO.salesHref,
  },
  {
    icon: MapPin,
    title: "Headquarters",
    content: `${CONTACT_INFO.address.line1}, ${CONTACT_INFO.address.line2}`,
    href: undefined,
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <motion.div
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {contactCards.map((card) => (
          <motion.div
            key={card.title}
            variants={fadeInUp}
            className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10">
              <card.icon className="h-5 w-5 text-orange-500" />
            </div>
            <h3 className="font-semibold text-navy-950">{card.title}</h3>
            {card.href ? (
              <a
                href={card.href}
                className="mt-1 block text-sm text-navy-500 transition-colors hover:text-orange-500"
              >
                {card.content}
              </a>
            ) : (
              <p className="mt-1 text-sm text-navy-500">{card.content}</p>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Business hours */}
      <motion.div
        className="rounded-2xl border border-navy-100 bg-navy-950 p-6 text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="mb-4 flex items-center gap-3">
          <Clock className="h-5 w-5 text-orange-400" />
          <h3 className="font-semibold">Business Hours</h3>
        </div>
        <ul className="space-y-2">
          {CONTACT_INFO.hours.map((slot) => (
            <li
              key={slot.day}
              className="flex justify-between text-sm text-navy-300"
            >
              <span>{slot.day}</span>
              <span className="text-white">{slot.time}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Office locations */}
      <motion.div
        className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="mb-4 font-semibold text-navy-950">Our Offices</h3>
        <ul className="space-y-4">
          {OFFICE_LOCATIONS.map((office) => (
            <li
              key={office.city}
              className="border-b border-navy-100 pb-4 last:border-0 last:pb-0"
            >
              <p className="font-medium text-navy-950">
                {office.city}, {office.country}
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-orange-500">
                {office.type}
              </p>
              <p className="mt-1 text-sm text-navy-500">{office.address}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
