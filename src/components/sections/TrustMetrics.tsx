"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const metrics = [
  { value: "24+", label: "Years Site Experience", suffix: "" },
  { value: "10+", label: "GW Monitored", suffix: "" },
  { value: "$2.5", label: "Billion Assets Protected", suffix: "B" },
  { value: "15%", label: "Average COD Acceleration", suffix: "%" },
];

export function TrustMetrics() {
  return (
    <section className="py-16 bg-brand-dark border-y border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="text-4xl md:text-5xl font-bold font-heading text-white mb-2 tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm md:text-base text-brand-muted uppercase tracking-wider font-medium">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
