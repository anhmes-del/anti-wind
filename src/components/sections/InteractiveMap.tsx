"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

export function InteractiveMap() {
  return (
    <section className="py-24 relative bg-brand-dark border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          title="Global Engineering Footprint."
          subtitle="From nearshore APAC megaprojects to European onshore farms, we've resolved defects across the globe."
          centered
        />

        <div className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[600px] mt-16 border border-white/10 rounded-2xl bg-[#0B0F19] overflow-hidden flex items-center justify-center">
          {/* Abstract Map Visualization - Using geometric grid and glowing nodes to simulate a map */}
          <div className="absolute inset-0 opacity-20" 
               style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
          />
          
          {/* Main Map SVG Placeholder / Abstraction */}
          <svg className="w-full h-full opacity-30" viewBox="0 0 1000 500" fill="none" stroke="currentColor">
             <path d="M100 200 Q 250 50, 400 200 T 700 200" strokeWidth="2" strokeDasharray="5,5" className="text-brand-cyan" />
             <path d="M200 300 Q 350 450, 500 300 T 800 300" strokeWidth="2" strokeDasharray="5,5" className="text-brand-orange" />
          </svg>

          {/* Pulse Points */}
          <div className="absolute top-[40%] left-[20%]">
             <div className="relative group">
                <span className="flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-cyan"></span>
                </span>
                <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 p-2 bg-white/10 backdrop-blur-md rounded border border-white/20 text-xs text-center opacity-0 group-hover:opacity-100 transition-opacity">
                   European Offshore
                </div>
             </div>
          </div>

          <div className="absolute top-[60%] left-[75%]">
             <div className="relative group">
                <span className="flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-brand-orange"></span>
                </span>
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 p-3 bg-white/10 backdrop-blur-md rounded border border-brand-orange/50 text-xs text-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                   <strong className="text-white block mb-1">Tra Vinh Wind Farm</strong>
                   Nearshore Pile Foundations
                </div>
             </div>
          </div>
          
          <div className="absolute top-[30%] left-[85%]">
             <div className="relative group">
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-cyan"></span>
                </span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
