"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { ArrowRight, Activity } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
        <div className="w-[800px] h-[800px] rounded-full border-[1px] border-brand-cyan/20 animate-[spin_60s_linear_infinite] absolute" />
        <div className="w-[600px] h-[600px] rounded-full border-[1px] border-brand-cyan/30 animate-[spin_40s_linear_infinite_reverse] absolute" />
        <div className="w-[400px] h-[400px] rounded-full border-[1px] border-brand-cyan/40 animate-[spin_20s_linear_infinite] absolute" />
        <div className="absolute bg-gradient-to-t from-brand-dark via-transparent to-brand-dark inset-0" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan mb-8 text-sm font-medium"
          >
            <Activity size={16} />
            <span>AI-Powered Engineering Intelligence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold font-heading text-white tracking-tight mb-6 leading-tight"
          >
            Accelerate COD. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-[#0088FF]">
              De-Risk Your Wind Assets.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-brand-muted mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Bridging the gap between theoretical EPC contracts and on-the-ground reality. We specialize in foundation defects, anchor bolt integrity, and commercial operation acceleration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto">
              Book Technical Review
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Watch AI Demo
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
