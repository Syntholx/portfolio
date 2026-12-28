import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";
export function Wave(props: { className?: string }) {
  const gradientId = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const waveAnimation = shouldReduceMotion
    ? {}
    : {
        animate: {
          y: [0, -8, 0],
        },
        transition: {
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut" as const,
        },
      };
  return (
    <motion.svg
      {...waveAnimation}
      viewBox="0 0 600 450"
      aria-hidden="true"
      className={`absolute z-0 text-primary pointer-events-none ${props.className ?? ""}`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" x2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="30%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="70%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 12 }, (_, index) => (
        <path
          key={index}
          d={`M 0 ${300 + index * 6} C 150 ${100 + index * 8}, 450 ${400 - index * 8}, 575 ${100 + index * 7}`}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.5"
          fill="none"
          opacity="0.3"
        />
      ))}
    </motion.svg>
  );
}
