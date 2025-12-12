import { motion } from "framer-motion";
import React from "react";
import { cn } from "../../utils/cn";

export interface LoaderProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "spinner" | "dots" | "pulse" | "bars";
  color?: string;
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({
  size = "md",
  variant = "spinner",
  color = "text-blue-600",
  className,
}) => {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-8 h-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  if (variant === "spinner") {
    return (
      <div className={cn("inline-block", className)}>
        <svg
          className={cn("animate-spin", sizes[size], color)}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      </div>
    );
  }

  if (variant === "dots") {
    const dotSize = {
      sm: "w-1.5 h-1.5",
      md: "w-2.5 h-2.5",
      lg: "w-3.5 h-3.5",
      xl: "w-4 h-4",
    };

    return (
      <div className={cn("flex gap-1", className)}>
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={cn("rounded-full bg-current", dotSize[size], color)}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === "pulse") {
    return (
      <motion.div
        className={cn("rounded-full bg-current", sizes[size], color, className)}
        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    );
  }

  if (variant === "bars") {
    const barSize = {
      sm: "w-1 h-4",
      md: "w-1.5 h-8",
      lg: "w-2 h-12",
      xl: "w-2.5 h-16",
    };

    return (
      <div className={cn("flex gap-1 items-end", className)}>
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className={cn("rounded bg-current", barSize[size], color)}
            animate={{ scaleY: [1, 1.5, 1] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    );
  }

  return null;
};

Loader.displayName = "Loader";
