"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, CircleChevronRight } from "lucide-react";
import {
  FOOTER_ABOUT,
  FOOTER_USEFUL_LINKS,
  FOOTER_CONTACT,
} from "@/lib/footer-constants";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-2 text-base font-bold text-white">
      <span className="h-5 w-1 bg-orange-500" aria-hidden="true" />
      {children}
    </h3>
  );
}

function QrCode() {
  return (
    <div
      className="flex h-36 w-36 items-center justify-center rounded bg-white p-2 sm:h-40 sm:w-40"
      aria-label="QR code to reach Packways India"
    >
      <svg viewBox="0 0 100 100" className="h-full w-full text-orange-500" aria-hidden="true">
        <rect width="100" height="100" fill="white" />
        <rect x="5" y="5" width="25" height="25" fill="currentColor" />
        <rect x="70" y="5" width="25" height="25" fill="currentColor" />
        <rect x="5" y="70" width="25" height="25" fill="currentColor" />
        <rect x="10" y="10" width="15" height="15" fill="white" />
        <rect x="75" y="10" width="15" height="15" fill="white" />
        <rect x="10" y="75" width="15" height="15" fill="white" />
        <rect x="13" y="13" width="9" height="9" fill="currentColor" />
        <rect x="78" y="13" width="9" height="9" fill="currentColor" />
        <rect x="13" y="78" width="9" height="9" fill="currentColor" />
        {[
          [40, 10], [50, 10], [60, 10], [40, 20], [60, 20], [40, 30], [50, 30],
          [10, 40], [20, 40], [30, 40], [50, 40], [70, 40], [90, 40],
          [40, 50], [60, 50], [80, 50], [40, 60], [50, 60], [70, 60],
          [40, 70], [60, 70], [80, 70], [90, 70], [50, 80], [70, 80], [90, 80],
          [40, 90], [60, 90], [80, 90],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="6" height="6" fill="currentColor" />
        ))}
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <FooterHeading>About Us</FooterHeading>
            <p className="text-sm leading-relaxed text-white/70">
              {FOOTER_ABOUT}
            </p>
          </div>

          <div>
            <FooterHeading>Usefull Links</FooterHeading>
            <ul className="space-y-3">
              {FOOTER_USEFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-orange-400"
                  >
                    <CircleChevronRight className="h-4 w-4 shrink-0 text-orange-500" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Contact Details</FooterHeading>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <span className="text-white/70">{FOOTER_CONTACT.address}</span>
              </li>
              <li>
                <a
                  href={FOOTER_CONTACT.phoneHref}
                  className="flex items-center gap-3 text-white/70 transition-colors hover:text-orange-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                  {FOOTER_CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={FOOTER_CONTACT.emailHref}
                  className="flex items-center gap-3 text-white/70 transition-colors hover:text-orange-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange-500" />
                  {FOOTER_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <FooterHeading>Reach Us</FooterHeading>
            <QrCode />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          &copy; {new Date().getFullYear()} Packways India Pvt. Ltd. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
