"use client";

import { motion } from "framer-motion";

const steps = [
  { number: "01", title: "Discovery", description: "We discuss your goals and requirements." },
  { number: "02", title: "Design", description: "Wireframes and mockups are created." },
  { number: "03", title: "Development", description: "Building your solution with care." },
  { number: "04", title: "Launch", description: "Deploy and optimize for success." },
];

export default function Process() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 md:mb-16 text-center"
        >
          My Process
        </motion.h2>
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-6 items-start"
            >
              <span className="text-2xl font-bold text-gray-300 flex-shrink-0">
                {step.number}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="text-gray-600 mt-1">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
