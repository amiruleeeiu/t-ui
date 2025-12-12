import { motion } from "framer-motion";
import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, className, checked, ...props }, ref) => {
    return (
      <label className="inline-flex items-center cursor-pointer group">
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
              "w-11 h-6 rounded-full transition-colors duration-200",
              "peer-checked:bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-500 peer-focus:ring-offset-2",
              "peer-disabled:opacity-50 peer-disabled:cursor-not-allowed",
              "bg-gray-300",
              className
            )}
          >
            <motion.div
              className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md"
              animate={{
                x: checked ? 20 : 0,
              }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 30,
              }}
            />
          </motion.div>
        </div>
        {label && (
          <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900">
            {label}
          </span>
        )}
      </label>
    );
  }
);

Switch.displayName = "Switch";
