"use client";

import React from "react";
import { motion } from "framer-motion";
import { pageIntroVariants, staggerContainerVariants } from "@/lib/motion-variants";

interface RevealProps {
  children: React.ReactNode;
  stagger?: boolean;
  className?: string;
  delay?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  stagger = false,
  className = "",
  delay = 0,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={stagger ? staggerContainerVariants : pageIntroVariants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
