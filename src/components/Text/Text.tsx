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
    xs: "text-xs font-semibold",
    sm: "text-sm font-semibold",
    md: "text-base font-semibold",
    lg: "text-lg font-semibold",
    xl: "text-xl font-semibold",
    "2xl": "text-2xl font-semibold",
    "3xl": "text-3xl font-semibold",
    "4xl": "text-4xl font-semibold",
    "5xl": "text-5xl font-semibold",
    "6xl": "text-6xl font-semibold",
    "7xl": "text-7xl font-semibold",
    "8xl": "text-8xl font-semibold",
    "9xl": "text-9xl font-semibold",
  };

  return <p className={cn(sizes[size], className)}>{children}</p>;
};

Text.displayName = "Text";
