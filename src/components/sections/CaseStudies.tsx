"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { GlassCard } from "../ui/GlassCard";
import { ArrowRight, FileText } from "lucide-react";

const cases = [
  {
    title: "Resolving 3mm Anchor Bolt Deflection",
    subtitle: "Nearshore Pile Foundations",
    description: "Identified and mandated rectification of critical anchor bolt misalignments pre-pour, saving the developer from severe structural compromise.",
    tag: "Quality Assurance",
  },
  {
    title: "Goldwind EPC Dispute Resolution",
    subtitle: "Delay Claim Mitigation",
    description: "Leveraged deep OEM documentation knowledge to successfully counter an opaque delay claim, accelerating COD by 3 weeks.",
    tag: "Contract Negotiation",
  },
  {
    title: "Concrete Slump Failure Intervention",
    subtitle: "T3WF Project Insights",
    description: "Halted a non-compliant concrete pour in real-time, preventing a multi-million dollar foundation removal operation.",
    tag: "Site Management",
  },
];

export function CaseStudies() {
  return (
    <section className="py-24 relative bg-brand-dark">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          title="Battle-Tested Proof."
          subtitle="We don't just write reports. We solve multi-million dollar problems on site."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {cases.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col hover:-translate-y-2 transition-transform duration-300 cursor-pointer">
                <div className="flex justify-between items-start mb-6">
                  <div className="px-3 py-1 bg-brand-cyan/10 text-brand-cyan text-xs font-medium uppercase tracking-wider rounded-full border border-brand-cyan/20">
                    {study.tag}
                  </div>
                  <FileText className="text-brand-muted" size={20} />
                </div>
                
                <h3 className="text-2xl font-heading font-bold text-white mb-2 leading-tight">
                  {study.title}
                </h3>
                <p className="text-sm text-brand-orange font-medium mb-4">
                  {study.subtitle}
                </p>
                <p className="text-brand-muted leading-relaxed flex-grow mb-6">
                  {study.description}
                </p>
                
                <div className="flex items-center text-brand-cyan font-medium text-sm mt-auto group-hover:text-white transition-colors">
                  Read Case Study <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
