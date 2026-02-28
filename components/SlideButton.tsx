"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface SlideButtonProps {
  text: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function SlideButton({ text, href, onClick, className = "" }: SlideButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const content = (
    <div className="relative min-h-[1.5rem] overflow-hidden">
      <motion.span
        initial={{ y: 0 }}
        animate={{ y: isHovered ? "-100%" : "0%" }}
        transition={{
          duration: 0.4,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="block"
      >
        {text}
      </motion.span>
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: isHovered ? "0%" : "100%" }}
        transition={{
          duration: 0.4,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute left-0 top-0 block w-full"
      >
        {text}
      </motion.span>
    </div>
  );

  const baseClassName = `relative overflow-hidden ${className || "bg-red-600 text-white px-8 py-4 rounded-xl hover:bg-red-700"}`;

  if (href) {
    return (
      <a
        href={href}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={baseClassName}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={baseClassName}
    >
      {content}
    </button>
  );
}
