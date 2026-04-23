"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Direction = "top" | "bottom" | "left" | "right";

type Props = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
};

const getInitial = (direction: Direction) => {
  switch (direction) {
    case "top":
      return { opacity: 0, y: -40 };
    case "bottom":
      return { opacity: 0, y: 40 };
    case "left":
      return { opacity: 0, x: -40 };
    case "right":
      return { opacity: 0, x: 40 };
    default:
      return { opacity: 0, y: 40 };
  }
};

export default function MotionWrapper({
  children,
  direction = "bottom",
  delay = 0,
  duration = 0.6,
  once = true,
  className = "",
}: Props) {
  return (
    <motion.div
      className={className}
      initial={getInitial(direction)}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // 🔥 easing más premium
      }}
      viewport={{ once, margin: "-80px" }} // 🔥 aparece antes
    >
      {children}
    </motion.div>
  );
}