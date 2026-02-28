"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Web Development",
    description: "Custom websites and web applications built with modern frameworks.",
  },
  {
    title: "UI/UX Design",
    description: "User-centered design that balances aesthetics with functionality.",
  },
  {
    title: "Performance",
    description: "Optimized solutions for fast loading and smooth experiences.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 md:mb-16 text-center"
        >
          Services
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl border border-gray-200 bg-white hover:shadow-lg transition-shadow"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
