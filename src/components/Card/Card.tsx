import React, { ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Heading } from "../Heading";

export interface CardProps {
  children: ReactNode;
  variant?: "elevated" | "outlined" | "filled";
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = "elevated",
  padding = "md",
  hoverable = false,
  className,
  onClick,
}) => {
  const variants = {
    elevated: "bg-white shadow-md",
    outlined: "bg-white border-2 border-gray-200",
    filled: "bg-gray-50",
  };

  const paddings = {
    none: "",
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  return (
    <div
      className={cn(
        "rounded-sm transition-all duration-200",
        variants[variant],
        paddings[padding],
        hoverable && "hover:shadow-lg cursor-pointer",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

Card.displayName = "Card";

export const CardHeader: React.FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn("mb-4", className)}>
    <Heading size="2xl" className="font-medium">{children}</Heading>
  </div>
);

export const CardBody: React.FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn("mb-5", className)}>{children}</div>
);

export const CardFooter: React.FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn("mt-4", className)}>{children}</div>
);

CardHeader.displayName = "CardHeader";
CardBody.displayName = "CardBody";
CardFooter.displayName = "CardFooter";
