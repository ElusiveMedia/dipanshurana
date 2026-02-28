"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200 bg-gray-50"
    >
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-600 text-sm">© {currentYear} Portfolio. Building high-performance websites that convert visitors into clients.</p>
        <div className="flex gap-6">
          <a href="https://www.instagram.com/dipanshusays/" className="text-gray-500 hover:text-gray-900 text-sm transition-colors">
            Instagram
          </a>
          <a href="https://www.linkedin.com/in/dipanshurn03" className="text-gray-500 hover:text-gray-900 text-sm transition-colors">
            LinkedIn
          </a>
          
        </div>
      </div>
    </motion.footer>
  );
}
