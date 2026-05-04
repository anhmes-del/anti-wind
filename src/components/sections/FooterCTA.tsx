"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { Download, MessageCircle } from "lucide-react";

export function FooterCTA() {
  return (
    <footer className="relative py-24 bg-[#05080E] border-t border-brand-cyan/20 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-cyan/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Stop Guessing. <span className="text-brand-orange">Start Knowing.</span>
          </h2>
          <p className="text-xl text-brand-muted mb-12">
            Equip your team with the intelligence needed to hold contractors accountable and safeguard your multi-million dollar assets.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" className="w-full sm:w-auto min-w-[280px]">
              <Download className="mr-2 h-5 w-5" />
              Download 2026 Foundation Risk Report
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto min-w-[280px]">
              <MessageCircle className="mr-2 h-5 w-5" />
              Chat on Zalo / WhatsApp
            </Button>
          </div>
        </motion.div>

        <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-brand-muted text-sm">
          <p>© 2026 Wind Project Intelligence. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
