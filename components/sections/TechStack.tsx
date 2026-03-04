"use client";

import { motion } from "framer-motion";

const tech = [
  "Java (8 · 17 · 21)",
  "Spring Boot",
  "Oracle PL/SQL",
  "MySQL",
  "SQL Server",
  "Docker",
  "Git",
  "REST APIs",
  "Microservices",
  "React",
  "Next.js",
  "JavaScript",
  "HTML/CSS",
];

export function TechStack() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Título forte */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold tracking-tight text-white"
        >
          Technology Stack
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-gray-400 max-w-2xl mx-auto"
        >
          Core technologies I use to build secure, scalable and enterprise-grade
          systems.
        </motion.p>

        {/* Pills */}
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {tech.map((item) => (
            <span
              key={item}
              className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:scale-105 transition"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
