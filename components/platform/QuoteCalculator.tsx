"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, IndianRupee, MapPin, Route } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import {
  INDIAN_CITIES,
  getDistanceKm,
  formatDistance,
  type CityName,
} from "@/lib/locations";
import { QUOTE_RATES } from "@/lib/quote-rates";
import type { ServiceSlug } from "@/lib/services-data";
import { fadeInUp } from "@/lib/animations";

const MATERIALS = [
  { label: "Standard Corrugated", multiplier: 1 },
  { label: "Premium Kraft", multiplier: 1.2 },
  { label: "Rigid Board", multiplier: 1.5 },
  { label: "Recycled Eco Board", multiplier: 1.1 },
] as const;

const FINISHES = [
  { label: "None", multiplier: 1 },
  { label: "Matte Lamination", multiplier: 1.15 },
  { label: "Gloss Lamination", multiplier: 1.15 },
  { label: "Spot UV", multiplier: 1.25 },
  { label: "Foil Stamping", multiplier: 1.35 },
] as const;

export default function QuoteCalculator() {
  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(SERVICES[0].slug);
  const [pickupCity, setPickupCity] = useState<CityName>("Mumbai");
  const [deliveryCity, setDeliveryCity] = useState<CityName>("Delhi");
  const [quantity, setQuantity] = useState(500);
  const [weight, setWeight] = useState(100);
  const [material, setMaterial] = useState(0);
  const [finish, setFinish] = useState(0);
  const [colors, setColors] = useState(4);

  const service = SERVICES.find((s) => s.slug === serviceSlug)!;
  const rates = QUOTE_RATES[serviceSlug];
  const isLogistics = rates.category === "logistics";

  const distanceKm = useMemo(
    () => getDistanceKm(pickupCity, deliveryCity),
    [pickupCity, deliveryCity]
  );

  const { estimate, transportCost, serviceCost } = useMemo(() => {
    const transport = rates.perKm * distanceKm;

    if (isLogistics) {
      const serviceTotal =
        rates.base + transport + (rates.perKg ?? 0) * weight;
      return {
        estimate: Math.round(serviceTotal),
        transportCost: Math.round(transport),
        serviceCost: Math.round(rates.base + (rates.perKg ?? 0) * weight),
      };
    }

    const qtyFactor =
      quantity < 200 ? 1.4 : quantity < 500 ? 1.2 : quantity < 1000 ? 1 : 0.85;
    const colorFactor = 1 + (colors - 1) * 0.08;
    const production =
      quantity *
      (rates.perUnit ?? 8) *
      MATERIALS[material].multiplier *
      FINISHES[finish].multiplier *
      qtyFactor *
      colorFactor;

    return {
      estimate: Math.round(rates.base + production + transport),
      transportCost: Math.round(transport),
      serviceCost: Math.round(rates.base + production),
    };
  }, [
    rates,
    distanceKm,
    isLogistics,
    weight,
    quantity,
    material,
    finish,
    colors,
  ]);

  const inputClass =
    "w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-navy-950 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20";

  return (
    <motion.div
      className="mx-auto max-w-4xl"
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-5 lg:col-span-3">
          <div className="premium-card p-6 sm:p-8">
            <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-navy-950">
              <Calculator className="h-5 w-5 text-orange-500" />
              Project Details
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-navy-700">
                  Service Type
                </label>
                <select
                  value={serviceSlug}
                  onChange={(e) =>
                    setServiceSlug(e.target.value as ServiceSlug)
                  }
                  className={inputClass}
                >
                  <optgroup label="Packaging & Printing">
                    {SERVICES.filter((s) => s.category === "packaging").map(
                      (s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      )
                    )}
                  </optgroup>
                  <optgroup label="Logistics">
                    {SERVICES.filter((s) => s.category === "logistics").map(
                      (s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      )
                    )}
                  </optgroup>
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-navy-700">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    Pickup Location
                  </label>
                  <select
                    value={pickupCity}
                    onChange={(e) =>
                      setPickupCity(e.target.value as CityName)
                    }
                    className={inputClass}
                  >
                    {INDIAN_CITIES.map((city) => (
                      <option key={city.name} value={city.name}>
                        {city.name}, {city.state}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-navy-700">
                    <MapPin className="h-4 w-4 text-orange-500" />
                    Delivery Location
                  </label>
                  <select
                    value={deliveryCity}
                    onChange={(e) =>
                      setDeliveryCity(e.target.value as CityName)
                    }
                    className={inputClass}
                  >
                    {INDIAN_CITIES.map((city) => (
                      <option key={city.name} value={city.name}>
                        {city.name}, {city.state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
                <Route className="h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <p className="text-sm font-semibold text-navy-950">
                    Estimated Distance: {formatDistance(distanceKm)}
                  </p>
                  <p className="text-xs text-navy-500">
                    {pickupCity} → {deliveryCity} (road distance estimate)
                  </p>
                </div>
              </div>

              {isLogistics ? (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-navy-700">
                    Cargo Weight: {weight.toLocaleString()} kg
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={5000}
                    step={10}
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full accent-orange-500"
                  />
                  <div className="mt-1 flex justify-between text-xs text-navy-400">
                    <span>10 kg</span>
                    <span>5,000 kg</span>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-navy-700">
                      Quantity: {quantity.toLocaleString()} units
                    </label>
                    <input
                      type="range"
                      min={50}
                      max={10000}
                      step={50}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                    <div className="mt-1 flex justify-between text-xs text-navy-400">
                      <span>50</span>
                      <span>10,000</span>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-navy-700">
                        Material
                      </label>
                      <select
                        value={material}
                        onChange={(e) => setMaterial(Number(e.target.value))}
                        className={inputClass}
                      >
                        {MATERIALS.map((m, i) => (
                          <option key={m.label} value={i}>
                            {m.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-navy-700">
                        Finish
                      </label>
                      <select
                        value={finish}
                        onChange={(e) => setFinish(Number(e.target.value))}
                        className={inputClass}
                      >
                        {FINISHES.map((f, i) => (
                          <option key={f.label} value={i}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-navy-700">
                      Print Colours: {colors}
                    </label>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      step={1}
                      value={colors}
                      onChange={(e) => setColors(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-28 rounded-2xl bg-navy-950 p-6 text-white sm:p-8">
            <p className="text-sm font-medium uppercase tracking-wider text-navy-400">
              Estimated Total
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <IndianRupee className="h-6 w-6 text-orange-400" />
              <span className="text-4xl font-extrabold text-white">
                {estimate.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="mt-6 space-y-2 border-t border-white/10 pt-6 text-sm text-navy-300">
              <p>
                <span className="text-navy-400">Service:</span> {service.title}
              </p>
              <p>
                <span className="text-navy-400">Route:</span> {pickupCity} →{" "}
                {deliveryCity}
              </p>
              <p>
                <span className="text-navy-400">Distance:</span>{" "}
                {formatDistance(distanceKm)}
              </p>
              <p>
                <span className="text-navy-400">Service cost:</span> ₹
                {serviceCost.toLocaleString("en-IN")}
              </p>
              <p>
                <span className="text-navy-400">Transport ({distanceKm} km):</span>{" "}
                ₹{transportCost.toLocaleString("en-IN")}
              </p>
              {!isLogistics && (
                <p>
                  <span className="text-navy-400">Quantity:</span>{" "}
                  {quantity.toLocaleString()} units
                </p>
              )}
              {isLogistics && (
                <p>
                  <span className="text-navy-400">Weight:</span>{" "}
                  {weight.toLocaleString()} kg
                </p>
              )}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-navy-400">
              Distance is estimated using road routing from city coordinates.
              Final pricing depends on cargo dimensions, service availability,
              and delivery timeline.
            </p>

            <a
              href="/get-quote"
              className="mt-6 flex w-full items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Request Formal Quote
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
