import { Variants } from "framer-motion";

// Framer Motion Spring & Easing Specifications for TheMakers studio animation system

export const SPRING_INTRO = {
  type: "spring" as const,
  stiffness: 100,
  damping: 15,
  mass: 1,
};

export const SPRING_TOGGLE = {
  type: "spring" as const,
  stiffness: 300,
  damping: 25,
};

export const EASING_EMPHASIZED: [number, number, number, number] = [0.16, 1, 0.3, 1]; // cubic-bezier(0.16, 1, 0.3, 1)
export const EASING_STANDARD: [number, number, number, number] = [0.4, 0, 0.2, 1];    // cubic-bezier(0.4, 0, 0.2, 1)
export const EASING_REVEAL: [number, number, number, number] = [0.215, 0.61, 0.355, 1];// cubic-bezier(0.215, 0.61, 0.355, 1)

export const pageIntroVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASING_REVEAL,
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const scrollRevealChildVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASING_REVEAL,
    },
  },
};

export const cardHoverVariants: Variants = {
  initial: { scale: 1, borderColor: "rgba(255, 255, 255, 0.08)" },
  hover: {
    scale: 1.02,
    borderColor: "rgba(255, 255, 255, 0.25)",
    transition: {
      duration: 0.4,
      ease: EASING_EMPHASIZED,
    },
  },
};

export const accordionContentVariants: Variants = {
  closed: { height: 0, opacity: 0 },
  open: {
    height: "auto",
    opacity: 1,
    transition: {
      height: { duration: 0.35, ease: EASING_STANDARD },
      opacity: { duration: 0.25, delay: 0.1 },
    },
  },
};

export const accordionIconVariants: Variants = {
  closed: { rotate: 0 },
  open: {
    rotate: 180,
    transition: { duration: 0.35, ease: EASING_STANDARD },
  },
};

// Refined Typography Entrance Animations
export const textHeadingRevealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EASING_EMPHASIZED,
    },
  },
};

export const textParagraphRevealVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.1,
      ease: EASING_STANDARD,
    },
  },
};

export const textLabelRevealVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASING_STANDARD,
    },
  },
};

