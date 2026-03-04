"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 text-center bg-black">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-white"
        >
          Let’s Work Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 text-gray-400 text-lg"
        >
          I’m open to high-impact backend opportunities, financial systems, and
          secure distributed architecture roles.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-col gap-6 items-center text-white"
        >
          <a
            href="mailto:lunay0000071@gmail.com"
            className="flex items-center gap-3 hover:text-gray-400 transition"
          >
            <Mail size={22} />
            lunay0000071@gmail.com
          </a>

          <a
            href="tel:+351937538169"
            className="flex items-center gap-3 hover:text-gray-400 transition"
          >
            <Phone size={22} />
            +351 937 538 169
          </a>
        </motion.div>
      </div>
    </section>
  );
}
