"use client";

import { motion } from "framer-motion";

interface SlideProps {
  children: React.ReactNode;
  id: string;
}

export default function SlideTemplate({ children, id }: SlideProps) {
  return (
    <section id={id} className="slide-wrapper">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="slide-content-canvas"
      >
        {children}
      </motion.div>
    </section>
  );
}
