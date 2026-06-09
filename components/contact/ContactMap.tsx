"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { CONTACT_INFO, GOOGLE_MAPS_EMBED_URL } from "@/lib/contact-constants";

export default function ContactMap() {
  const address = `${CONTACT_INFO.address.line1}, ${CONTACT_INFO.address.line2}`;

  return (
    <motion.section
      className="bg-navy-50 py-16 sm:py-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      aria-label="Office location map"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="premium-card overflow-hidden">
          <div className="flex items-start gap-4 border-b border-navy-100 px-6 py-5 sm:px-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/25">
              <MapPin className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="font-bold text-navy-950">Bawana Industrial Area</p>
              <p className="mt-1 text-sm text-navy-500">{address}</p>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9]">
            <iframe
              src={GOOGLE_MAPS_EMBED_URL}
              title="Packways India — Bawana Industrial Area, Delhi"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
