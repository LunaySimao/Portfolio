"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Financial Processing Platform",
    description:
      "Designed and maintained backend services for payment processing and transaction systems.",
    impact: "Improved transaction reliability and reduced system latency.",
  },
  {
    title: "Client Management API",
    description:
      "Built secure REST APIs using Java and Spring Boot with role-based access control.",
    impact: "Enhanced security and improved response times.",
  },
  {
    title: "Portfolio & Modern Web Applications",
    description:
      "Developed responsive full-stack applications using React and modern frontend tooling.",
    impact: "Delivered high-performance user experiences.",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold"
        >
          Projects & Impact
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold">{project.title}</h3>

              <p className="mt-4 text-gray-400">{project.description}</p>

              <p className="mt-4 text-sm text-gray-500">{project.impact}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
