"use client";

import { motion } from "framer-motion";
import SlideButton from "./SlideButton";

export default function CTA() {
  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="container mx-auto max-w-2xl text-center relative"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Ready to Turn Your Website Into a Growth Engine?
        </h2>
        <p className="text-gray-600 mb-8">
          Let&apos;s build a digital experience that works as hard as you do.
        </p>
        <SlideButton
          text="Start a Project"
          href="mailto:dipanshurn03@gmail.com"
          className="inline-block px-8 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
        />
      </motion.div>
    </section>
  );
}
