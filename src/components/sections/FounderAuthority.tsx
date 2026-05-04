"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

export function FounderAuthority() {
  return (
    <section className="py-24 relative bg-brand-dark overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Photo Placeholder */}
              <div className="w-full h-full rounded-lg bg-gradient-to-tr from-[#1E293B] to-[#0F172A] border border-white/10 flex items-center justify-center overflow-hidden">
                 <span className="text-brand-muted uppercase tracking-widest text-sm">[Founder Portrait]</span>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-cyan/20 border border-brand-cyan/40 backdrop-blur-md rounded-lg flex items-center justify-center">
                 <div className="text-center">
                    <span className="block text-2xl font-bold text-white">24+</span>
                    <span className="text-[10px] uppercase tracking-wider text-brand-cyan font-bold">Years Exp</span>
                 </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <SectionHeading
              title="Built on 24 Years of Site Reality."
              className="mb-8"
            />
            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-brand-muted leading-relaxed">
                Most consultancies operate from theoretical spreadsheets. We operate from a quarter-century of hands-on site and construction management.
              </p>
              <p className="text-brand-muted leading-relaxed mt-4">
                Having led massive infrastructure projects, including complex nearshore pile foundations like the Tra Vinh Wind Farm, we understand exactly where contractors cut corners, how OEMs negotiate claims, and why QA/QC failures destroy asset lifespans.
              </p>
              <div className="mt-8 pl-6 border-l-2 border-brand-orange">
                <p className="text-xl text-white/90 font-medium italic">
                  "We don't just audit your paperwork. We actively intervene to protect your schedule and your asset's structural integrity."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
