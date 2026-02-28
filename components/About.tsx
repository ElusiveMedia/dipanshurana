"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 md:mb-16 text-center"
        >
          About Me
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Strategic Design.</h3>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Clean Code.</h3>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Measurable Growth.</h3>
          </div>
          <div>
            <motion.p
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              I&apos;m a full stack creative developer who builds websites that don&apos;t just look good — they perform.
              I combine user psychology, modern design systems, and scalable engineering to create digital experiences that convert visitors into clients.
              Every decision — from layout to speed — is intentional.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
