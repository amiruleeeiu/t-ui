import React, { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface TextProps {
  children: ReactNode;
  size?:
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "xs"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl"
    | "7xl"
    | "8xl"
    | "9xl";
  className?: string;
}

export const Text: React.FC<TextProps> = ({
  children,
  size = "md",
  className,
}) => {
  const sizes = {
    xs: "text-xs ",
    sm: "text-sm ",
    md: "text-base ",
    lg: "text-lg ",
    xl: "text-xl ",
    "2xl": "text-2xl ",
    "3xl": "text-3xl ",
    "4xl": "text-4xl ",
    "5xl": "text-5xl ",
    "6xl": "text-6xl ",
    "7xl": "text-7xl ",
    "8xl": "text-8xl ",
    "9xl": "text-9xl ",
  };

  return (
    <p
      className={cn(
        "tracking-[0.00938em] leading-6 font-semibold",
        sizes[size],
        className
      )}
    >
      {children}
    </p>
  );
};

Text.displayName = "Text";
