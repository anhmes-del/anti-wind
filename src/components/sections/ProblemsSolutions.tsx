"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { twMerge } from "tailwind-merge";

const data = [
  {
    id: "foundation",
    problem: "Foundation Concrete Defects",
    problemDesc: "Micro-cracking and pour inconsistencies that threaten the 25-year structural lifespan of the turbine.",
    solution: "Advanced QA/QC & Investigation",
    solutionDesc: "Surgical intervention during the pour phase and deep structural investigations post-pour to mandate contractor rectification before COD.",
    roi: "Prevents $2M+ in potential lifecycle repair costs.",
  },
  {
    id: "anchor",
    problem: "Anchor Bolt Tensioning Failures",
    problemDesc: "Millimeter misalignments and improper tensioning that OEM manuals explicitly forbid, yet contractors routinely miss.",
    solution: "Tension Troubleshooting & OEM Negotiation",
    solutionDesc: "We leverage our deep experience with Vestas and Goldwind to force contractors to comply with precise tolerance requirements.",
    roi: "Secures OEM warranty validity and prevents catastrophic failure.",
  },
  {
    id: "claims",
    problem: "Opaque EPC & OEM Delay Claims",
    problemDesc: "Contractors burying the owner in thousands of RFI and variation documents to justify schedule slippage.",
    solution: "AI Document Intelligence & Dispute Resolution",
    solutionDesc: "Our proprietary AI indexes every transmittal and QA/QC report, instantly building a rock-solid counter-claim.",
    roi: "Accelerates COD handover by an average of 15%.",
  },
];

export function ProblemsSolutions() {
  const [activeTab, setActiveTab] = useState(data[0].id);

  return (
    <section className="py-24 relative overflow-hidden bg-brand-dark">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          title="The Chaos of Construction, Solved."
          subtitle="Stop reacting to EPC contractor mistakes. Start demanding intelligent accountability."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-16 max-w-6xl mx-auto">
          {/* Left Side: Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {data.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={twMerge(
                    "text-left p-6 rounded-lg transition-all border",
                    isActive
                      ? "bg-white/10 border-brand-orange/50 shadow-[0_0_20px_rgba(255,90,0,0.1)]"
                      : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-brand-cyan/30"
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <AlertCircle
                        className={isActive ? "text-brand-orange" : "text-brand-muted"}
                        size={24}
                      />
                      <h3 className="font-heading font-bold text-xl text-white">
                        {item.problem}
                      </h3>
                    </div>
                    <ChevronRight
                      className={twMerge(
                        "transition-transform",
                        isActive ? "text-brand-orange rotate-90" : "text-brand-muted"
                      )}
                      size={20}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Content Content */}
          <div className="lg:col-span-7">
            <GlassCard className="h-full min-h-[400px] flex flex-col justify-center border-brand-cyan/20 bg-gradient-to-br from-brand-cyan/5 to-transparent">
              <AnimatePresence mode="wait">
                {data.map(
                  (item) =>
                    activeTab === item.id && (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col h-full justify-between"
                      >
                        <div>
                          <div className="mb-8 pb-8 border-b border-white/10">
                            <h4 className="text-sm uppercase tracking-wider text-brand-muted mb-2 font-bold">
                              The Reality
                            </h4>
                            <p className="text-xl text-white/90 leading-relaxed">
                              {item.problemDesc}
                            </p>
                          </div>

                          <div>
                            <div className="flex items-center gap-3 mb-4">
                              <CheckCircle2 className="text-brand-cyan" size={28} />
                              <h4 className="text-2xl font-heading font-bold text-brand-cyan">
                                {item.solution}
                              </h4>
                            </div>
                            <p className="text-lg text-brand-muted leading-relaxed">
                              {item.solutionDesc}
                            </p>
                          </div>
                        </div>

                        <div className="mt-12 p-4 bg-brand-cyan/10 border border-brand-cyan/20 rounded-md">
                          <p className="text-white font-medium flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                            {item.roi}
                          </p>
                        </div>
                      </motion.div>
                    )
                )}
              </AnimatePresence>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
