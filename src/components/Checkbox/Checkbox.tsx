import { motion } from "framer-motion";
import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className, checked, ...props }, ref) => {
    const isControlled = checked !== undefined;

    return (
      <div className="flex flex-col">
        <label className="inline-flex items-center cursor-default group">
          <div className="relative">
            <input
              ref={ref}
              type="checkbox"
              className="sr-only peer"
              checked={checked}
              {...props}
            />
            <motion.div
              className={cn(
                "w-4 h-4 border rounded flex items-center justify-center",
                "peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400/50 peer-focus-visible:ring-offset-2",
                "peer-disabled:opacity-50 peer-disabled:cursor-not-allowed",
                "hover:border-blue-400",
                error ? "border-red-500" : "border-gray-300",
                checked && "bg-blue-600 border-blue-600",
                !isControlled &&
                  "peer-checked:bg-blue-600 peer-checked:border-blue-600",
                className
              )}
              whileTap={{ scale: 0.95 }}
              animate={{
                backgroundColor:
                  isControlled && checked ? "#4f46e5" : "transparent",
                borderColor:
                  isControlled && checked
                    ? "#4f46e5"
                    : error
                    ? "#ef4444"
                    : "#d1d5db",
              }}
              transition={{ duration: 0.2 }}
            >
              {isControlled ? (
                <motion.svg
                  className="w-3.5 h-3.5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  initial={false}
                  animate={{
                    opacity: checked ? 1 : 0,
                    scale: checked ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.15 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
              ) : (
                <svg
                  className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-150"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </motion.div>
          </div>
          {label && (
            <span className="ml-2 text-sm text-gray-700 group-hover:text-gray-900">
              {label}
            </span>
          )}
        </label>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
