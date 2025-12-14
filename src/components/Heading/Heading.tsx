import React, { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface HeadingProps {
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

export const Heading: React.FC<HeadingProps> = ({
  children,
  size = "md",
  className,
}) => {
  const sizes = {
    xs: "text-xs font-bold",
    sm: "text-sm font-bold",
    md: "text-base font-bold",
    lg: "text-lg font-bold",
    xl: "text-xl font-bold",
    "2xl": "text-2xl font-bold",
    "3xl": "text-3xl font-bold",
    "4xl": "text-4xl font-bold",
    "5xl": "text-5xl font-bold",
    "6xl": "text-6xl font-bold",
    "7xl": "text-7xl font-bold",
    "8xl": "text-8xl font-bold",
    "9xl": "text-9xl font-bold",
  };

  return <p className={cn(sizes[size], className)}>{children}</p>;
};

Heading.displayName = "Heading";
