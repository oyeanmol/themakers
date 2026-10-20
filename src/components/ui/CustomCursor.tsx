"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only run on non-touch desktop pointers
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if hovering over element with data-cursor
      const target = (e.target as HTMLElement)?.closest("[data-cursor]") as HTMLElement;
      if (target) {
        const text = target.getAttribute("data-cursor") || "View";
        setCursorText(text);
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 z-50 pointer-events-none px-3 py-1.5 rounded-full bg-white text-black font-semibold text-xs shadow-2xl flex items-center gap-1 select-none"
      animate={{
        x: position.x - 24,
        y: position.y - 24,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
    >
      <span>{cursorText}</span>
      <span>→</span>
    </motion.div>
  );
};
