"use client";

import { motion, Variants } from "framer-motion";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number; // optional delay before starting
}

export default function TextReveal({ text, className = "", delay = 0 }: TextRevealProps) {
  // Parent container variants for staggering
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  // Each word animation
  const wordVariant: Variants = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0, 0, 0.2, 1] }, // ease-in-out
    },
  };

  const words = text.split(" ");

  return (
    <motion.p
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.7 }}
      className={`inline-block ${className}`}
      
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariant}
          className="inline-block"
          
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""} {/* preserve spaces */}
        </motion.span>
      ))}
    </motion.p>
  );
}