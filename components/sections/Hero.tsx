"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-24 flex flex-col items-center justify-center px-6 text-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#141414_0%,#000_70%)]" />

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold tracking-tight text-white"
      >
        Lunay Simão
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-6 max-w-3xl text-xl text-gray-300 leading-relaxed"
      >
        Enterprise Financial Backend Engineer building secure, scalable and
        high-performance distributed systems — with modern full-stack
        capabilities.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-4 text-sm text-gray-500 uppercase tracking-widest"
      >
        Java · Spring Boot · Distributed Systems · Payments · React · Secure
        APIs
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap justify-center gap-6 mt-12"
      >
        <a
          href="/Lunay-Simao-CV.pdf"
          download
          className="flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform"
        >
          <Download size={18} />
          Download CV
        </a>

        <a
          href="https://github.com/LunaySimao"
          target="_blank"
          className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
        >
          <Github size={18} />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/lunay-sim%C3%A3o-03b7441a4"
          target="_blank"
          className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition"
        >
          <Linkedin size={18} />
          LinkedIn
        </a>
      </motion.div>
    </section>
  );
}
