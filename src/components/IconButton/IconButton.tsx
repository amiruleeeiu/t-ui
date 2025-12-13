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

export const IconButton = forwardRef<HTMLButtonElement, ButtonProps>(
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
      "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 p-1.5 rounded-sm hover:bg-blue-100 hover:text-blue-700";

    const isDisabled = disabled || isLoading;

    return (
      <motion.button
        ref={ref}
        // whileTap={{ scale: isDisabled ? 1 : 0.98 }}
        // whileHover={{ scale: isDisabled ? 1 : 1.01 }}
        className={cn(baseStyles, fullWidth && "w-full", className)}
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

IconButton.displayName = "IconButton";
