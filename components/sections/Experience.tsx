"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Engineer",
    company: "Enterprise Integration Platform",
    location: "Lisbon, Portugal",
    period: "Jan 2025 — Present",
    highlights: [
      "Develop integration platform serving multinational clients across continents",
      "Lead migration of repositories from Azure DevOps to GitHub improving governance and CI workflows",
      "Implement unit testing strategy using JUnit & Mockito ensuring code reliability",
      "Develop features and corrective maintenance using modern Java 21",
      "Containerise services using Docker with PostgreSQL environments",
    ],
    tech: "Java 21 · Spring Boot · Docker · PostgreSQL · JUnit · Mockito · GitHub",
  },
  {
    role: "Backend Engineer",
    company: "SIBS",
    location: "Lisbon, Portugal",
    period: "Apr 2025 — Dec 2025",
    highlights: [
      "Developed core payment services supporting MB WAY and ATM nationwide operations",
      "Optimised backend routines handling high-volume financial transactions",
      "Implemented secure processing logic aligned with compliance standards",
      "Maintained high-availability systems within critical financial infrastructure",
    ],
    tech: "Java 8 · Spring Boot 3 · Oracle PL/SQL · REST · XML · Jenkins · Linux",
  },
  {
    role: "Business Intelligence Developer",
    company: "Capgemini",
    location: "Lisbon, Portugal",
    period: "May 2022 — Aug 2024",
    highlights: [
      "Delivered regulatory XML reports submitted to the Central Bank",
      "Optimised Exchange Control System through advanced PL/SQL indexing improvements",
      "Developed auditing routines ensuring banking data integrity",
      "Provided production support for multiple financial institutions",
    ],
    tech: "Oracle PL/SQL · Java 8 · OBIEE · XML · Shell Script",
  },
];

const earlyCareer = [
  {
    role: "Trainee Consultant",
    company: "IS Retail Soluções Informáticas",
    period: "Dec 2021 — Feb 2022",
  },
  {
    role: "Scientific Research Fellow",
    company: "Polytechnic Institute of Setúbal",
    period: "Jul 2020 — Nov 2020",
  },
];

export function Experience() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold tracking-tight text-white"
        >
          Professional Experience
        </motion.h2>

        <div className="mt-20 relative border-l border-white/10 pl-10 space-y-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-white">{exp.role}</h3>

              <p className="text-gray-400 mt-1">
                {exp.company} · {exp.location}
              </p>

              <span className="text-sm text-gray-500">{exp.period}</span>

              <ul className="mt-6 space-y-3 text-gray-400">
                {exp.highlights.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-gray-500">{exp.tech}</p>
            </motion.div>
          ))}
        </div>

        {/* Early Career Section */}
        <div className="mt-24">
          <h3 className="text-xl font-semibold text-gray-400">
            Early Career & Academic Experience
          </h3>

          <ul className="mt-6 space-y-3 text-gray-500">
            {earlyCareer.map((exp, index) => (
              <li key={index}>
                {exp.role} — {exp.company} ({exp.period})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
