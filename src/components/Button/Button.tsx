import { motion } from "framer-motion";
import React, { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";
import Spinner from "../Spinner/Spinner";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "link"
    | "destructive";
  size?: "sm" | "md" | "lg" | "xl" | "icon";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  loadingText?: string;
  iconOnly?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      fullWidth = false,
      loadingText,
      iconOnly = false,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "font-display inline-flex items-center justify-center font-medium rounded-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

    const variants = {
      primary:
        "bg-primary font-poppins text-white hover:bg-primary-hover focus-visible:ring-primary active:bg-blue-800 shadow-sm",
      secondary:
        "bg-secondary text-white hover:bg-secondary-hover focus-visible:ring-slate-500 active:bg-slate-800 shadow-sm",
      outline:
        "border-2 border-primary text-primary bg-transparent hover:bg-blue-50 focus-visible:ring-blue-500 active:bg-blue-100",
      ghost:
        "text-gray-700 bg-transparent hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-gray-500 active:bg-gray-200",
      danger:
        "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500 active:bg-red-800 shadow-sm",
      destructive:
        "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500 active:bg-red-800 shadow-sm",
      link: "text-blue-600 underline-offset-4 hover:underline focus-visible:ring-blue-500 bg-transparent",
    };

    const sizes = {
      sm: "h-9 px-3 text-sm gap-1.5",
      md: "h-10 px-4 text-base gap-2",
      lg: "h-11 px-6 text-lg gap-2.5",
      xl: "h-15 px-8 text-xl gap-2.5",
      icon: "h-10 w-10",
    };

    const isDisabled = disabled || isLoading;

    return (
      <motion.button
        ref={ref}
        // whileTap={{ scale: isDisabled ? 1 : 0.98 }}
        // whileHover={{ scale: isDisabled ? 1 : 1.01 }}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[iconOnly ? "icon" : size],
          fullWidth && "w-full",
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {isLoading && !iconOnly && <Spinner size={size} />}
        {isLoading && iconOnly && <Spinner size="icon" />}
        {!isLoading && leftIcon && !iconOnly && (
          <span className="inline-flex">{leftIcon}</span>
        )}
        {!iconOnly && (
          <span>{isLoading && loadingText ? loadingText : children}</span>
        )}
        {iconOnly && !isLoading && children}
        {!isLoading && rightIcon && !iconOnly && (
          <span className="inline-flex">{rightIcon}</span>
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
