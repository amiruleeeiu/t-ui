import { motion } from "framer-motion";
import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "../../utils/cn";

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className, checked, ...props }, ref) => {
    const isControlled = checked !== undefined;

    return (
      <label className="inline-flex items-center group">
        <div className="relative">
          <input
            ref={ref}
            type="radio"
            className="sr-only peer"
            checked={checked}
            {...props}
          />
          <motion.div
            className={cn(
              "w-4.5 h-4.5 border-2 border-gray-350 rounded-full flex items-center justify-center transition-colors duration-200",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400/50 peer-focus-visible:ring-offset-2",
              "peer-disabled:opacity-50 peer-disabled:cursor-not-allowed",
              "border-gray-300",
              checked && "!border-blue-600",
              !isControlled && "peer-checked:border-blue-600",
              className
            )}
            whileTap={{ scale: 0.95 }}
          >
            {isControlled ? (
              <motion.svg
                className="w-2 h-2"
                viewBox="0 0 10 10"
                initial={false}
                animate={{ scale: checked ? 1 : 0 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              >
                <circle cx="5" cy="5" r="5" fill="#2563eb" />
              </motion.svg>
            ) : (
              <svg
                className="w-2.5 h-2.5 scale-0 peer-checked:scale-100 transition-transform duration-150 ease-out"
                viewBox="0 0 10 10"
              >
                <circle cx="5" cy="5" r="5" fill="#2563eb" />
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
    );
  }
);

Radio.displayName = "Radio";
