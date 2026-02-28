"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Exceptional work and communication throughout the project.",
    author: "Shagun Singh",
    role: "CEO, Simplyy",
  },
  {
    quote: "Delivered on time with attention to detail. Highly recommend!",
    author: "Raghav Khandelwaal",
    role: "CEO,Esquare",
  },
  {
    quote: "He's a great developer and a great person to work with.",
    author: "Dr. Ibrahiam Badar",
    role: "Manager, Estater"
  },
  {
    quote: "Excellent work and communication. Highly recommended!",
    author: "Sachin Sen",
    role: "Senior Manager, Propequity",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 md:mb-16 text-center"
        >
          Testimonials
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 bg-white rounded-xl border border-gray-200"
            >
              <p className="text-gray-600 italic mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
              <footer>
                <cite className="font-semibold text-gray-900 not-italic">
                  {testimonial.author}
                </cite>
                <span className="text-gray-500 text-sm block">{testimonial.role}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
