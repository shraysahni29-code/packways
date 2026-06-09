"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  FileText,
  MessageSquare,
  LogIn,
  CheckCircle2,
} from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const MOCK_ORDERS = [
  { id: "PW-2847", project: "Luxury Cosmetic Boxes", status: "In Production", progress: 65 },
  { id: "PW-2831", project: "Retail Brochure Print", status: "Proof Review", progress: 40 },
  { id: "PW-2819", project: "E-Commerce Mailers", status: "Shipped", progress: 100 },
] as const;

const PORTAL_FEATURES = [
  { icon: Package, title: "Order Tracking", description: "Live status from proof to dispatch" },
  { icon: FileText, title: "Invoices & Documents", description: "Download invoices and dielines" },
  { icon: MessageSquare, title: "Project Messaging", description: "Chat directly with your account manager" },
] as const;

export default function ClientPortal() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");

  const inputClass =
    "w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 placeholder:text-navy-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20";

  if (!loggedIn) {
    return (
      <motion.div
        className="mx-auto max-w-md"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <div className="premium-card p-8">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
              <LayoutDashboard className="h-8 w-8 text-orange-500" />
            </div>
          </div>
          <h2 className="text-center text-2xl font-bold text-navy-950">
            Client Portal Login
          </h2>
          <p className="mt-2 text-center text-sm text-navy-500">
            Access your orders, proofs, and account documents.
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setLoggedIn(true);
            }}
          >
            <div>
              <label className="mb-1.5 block text-sm font-medium text-navy-700">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-navy-700">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-navy-400">
            New client?{" "}
            <a href="/contact" className="font-medium text-orange-500 hover:text-orange-600">
              Contact us to set up your account
            </a>
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="mx-auto max-w-5xl"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-navy-950">Welcome back</h2>
          <p className="text-navy-500">{email || "client@company.com"}</p>
        </div>
        <button
          type="button"
          onClick={() => setLoggedIn(false)}
          className="text-sm font-medium text-navy-500 hover:text-orange-500"
        >
          Sign out
        </button>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {PORTAL_FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="premium-card p-6"
          >
            <feature.icon className="mb-3 h-6 w-6 text-orange-500" />
            <h3 className="font-bold text-navy-950">{feature.title}</h3>
            <p className="mt-1 text-sm text-navy-500">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="premium-card">
        <div className="border-b border-navy-100 px-6 py-4">
          <h3 className="font-bold text-navy-950">Active Orders</h3>
        </div>
        <div className="divide-y divide-navy-100">
          {MOCK_ORDERS.map((order) => (
            <div key={order.id} className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-orange-500">{order.id}</p>
                <p className="font-medium text-navy-950">{order.project}</p>
                <p className="text-sm text-navy-500">{order.status}</p>
              </div>
              <div className="flex items-center gap-3 sm:w-48">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-navy-100">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{ width: `${order.progress}%` }}
                  />
                </div>
                {order.progress === 100 && (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
