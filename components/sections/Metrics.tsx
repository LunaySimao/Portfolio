"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1200;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
}

export function Metrics() {
  return (
    <section className="py-32 px-6 text-center">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-5xl font-bold">
            <Counter value={5} />+
          </h3>
          <p className="mt-4 text-gray-400">Years in financial systems</p>
        </div>

        <div>
          <h3 className="text-5xl font-bold">
            <Counter value={100} />%
          </h3>
          <p className="mt-4 text-gray-400">Secure API compliance</p>
        </div>

        <div>
          <h3 className="text-5xl font-bold">
            <Counter value={24} />
            /7
          </h3>
          <p className="mt-4 text-gray-400">High-availability mindset</p>
        </div>
      </div>
    </section>
  );
}
