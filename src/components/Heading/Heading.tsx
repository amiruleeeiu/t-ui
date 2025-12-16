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
    xs: "text-xs",
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
    "4xl": "text-4xl",
    "5xl": "text-5xl",
    "6xl": "text-6xl",
    "7xl": "text-7xl",
    "8xl": "text-8xl",
    "9xl": "text-9xl",
  };

  return <p className={cn("font-[600] tracking-wide",sizes[size], className)}>{children}</p>;
};

Heading.displayName = "Heading";
