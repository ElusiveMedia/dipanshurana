"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SlideButton from "./SlideButton";

const navLinks = ["Home", "About", "Services", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <SlideButton
            text="Dipanshu Rana"
            onClick={() => scrollToSection("home")}
            className="text-xl font-bold text-gray-900 bg-transparent px-0 py-0 rounded-none shadow-none hover:shadow-none hover:bg-transparent"
          />

          {/* Desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link}>
                <SlideButton
                  text={link}
                  onClick={() => scrollToSection(link)}
                  className="text-gray-600 hover:text-gray-900 transition-colors bg-transparent px-0 py-0 rounded-none shadow-none hover:shadow-none hover:bg-transparent"
                />
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden py-4 space-y-2"
            >
              {navLinks.map((link) => (
                <li key={link}>
                  <SlideButton
                    text={link}
                    onClick={() => scrollToSection(link)}
                    className="block w-full text-left py-2 text-gray-600 hover:text-gray-900 bg-transparent px-0 rounded-none shadow-none hover:shadow-none hover:bg-transparent"
                  />
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
