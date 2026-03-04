"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Headline isolada para ter mais impacto */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight"
        >
          Engineering Financial Systems
          <span className="block text-gray-400">at Scale</span>
        </motion.h2>

        {/* Conteúdo em grid */}
        <div className="mt-16 grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-gray-300 text-lg leading-relaxed"
          >
            <p>
              I specialise in designing and maintaining secure, high-performance
              backend systems within banking and payment processing
              environments.
            </p>

            <p className="mt-6">
              My focus is reliability, scalability and transactional integrity —
              ensuring mission-critical systems remain stable under load.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <h3 className="text-xl font-semibold text-white">Core Expertise</h3>

            <ul className="mt-6 space-y-4 text-gray-400">
              <li>• Distributed systems architecture</li>
              <li>• Secure REST APIs</li>
              <li>• Role-based access control</li>
              <li>• Performance optimisation (SQL & JVM)</li>
              <li>• Enterprise Java & Spring Boot</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
