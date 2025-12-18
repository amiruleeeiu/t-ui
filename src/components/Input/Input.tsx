import React, {
  InputHTMLAttributes,
  createContext,
  forwardRef,
  useContext,
} from "react";
import { cn } from "../../utils/cn";

interface InputContextValue {
  error?: string;
  disabled?: boolean;
  size: "sm" | "md" | "lg";
}

const InputContext = createContext<InputContextValue | undefined>(undefined);

const useInputContext = () => {
  const context = useContext(InputContext);
  if (!context) {
    throw new Error("Input compound components must be used within Input.Root");
  }
  return context;
};

const sizeClasses = {
  sm: "px-2 py-1 text-sm",
  md: "px-3 py-[.4rem] text-base",
  lg: "px-4 py-2 text-lg",
};

// Root Component
export interface InputRootProps {
  children: React.ReactNode;
  error?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const InputRoot = ({
  children,
  error,
  disabled,
  size = "md",
  className,
}: InputRootProps) => {
  return (
    <InputContext.Provider value={{ error, disabled, size }}>
      <div className={cn("w-full", className)}>{children}</div>
    </InputContext.Provider>
  );
};

// Label Component
interface InputLabelProps {
  children: React.ReactNode;
  className?: string;
}

const InputLabel = ({ children, className }: InputLabelProps) => {
  return (
    <label
      className={cn("block text-sm font-medium text-gray-700 mb-1", className)}
    >
      {children}
    </label>
  );
};

// Wrapper Component
interface InputWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const InputWrapper = ({ children, className }: InputWrapperProps) => {
  return <div className={cn("relative", className)}>{children}</div>;
};

// Field Component
interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  hasLeftAddon?: boolean;
  hasRightAddon?: boolean;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({ className, hasLeftAddon, hasRightAddon, ...props }, ref) => {
    const { error, disabled, size } = useInputContext();

    return (
      <input
        ref={ref}
        className={cn(
          "w-full border rounded-sm transition-all duration-200",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
          "disabled:bg-gray-100 disabled:cursor-not-allowed",
          error
            ? "border-red-500 focus:ring-2 focus:ring-red-500"
            : "border-gray-300 hover:border-gray-400",
          hasLeftAddon && "pl-10",
          hasRightAddon && "pr-10",
          sizeClasses[size],
          className
        )}
        disabled={disabled}
        aria-invalid={error ? "true" : "false"}
        {...props}
      />
    );
  }
);

InputField.displayName = "InputField";

// Left Addon Component
interface InputLeftAddonProps {
  children: React.ReactNode;
  className?: string;
}

const InputLeftAddon = ({ children, className }: InputLeftAddonProps) => {
  return (
    <div
      className={cn(
        "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
        className
      )}
    >
      {children}
    </div>
  );
};

// Right Addon Component
interface InputRightAddonProps {
  children: React.ReactNode;
  className?: string;
}

const InputRightAddon = ({ children, className }: InputRightAddonProps) => {
  return (
    <div
      className={cn(
        "absolute right-3 top-1/2 -translate-y-1/2 text-gray-400",
        className
      )}
    >
      {children}
    </div>
  );
};

// Error Component
interface InputErrorProps {
  children?: React.ReactNode;
  className?: string;
}

const InputError = ({ children, className }: InputErrorProps) => {
  const { error } = useInputContext();
  if (!error && !children) return null;

  return (
    <p className={cn("mt-1 text-sm text-red-600", className)}>
      {children || error}
    </p>
  );
};

// Helper Text Component
interface InputHelperTextProps {
  children: React.ReactNode;
  className?: string;
}

const InputHelperText = ({ children, className }: InputHelperTextProps) => {
  const { error } = useInputContext();
  if (error) return null;

  return (
    <p className={cn("mt-1 text-sm text-gray-500", className)}>{children}</p>
  );
};

// Export compound component
export const Input = {
  Root: InputRoot,
  Label: InputLabel,
  Wrapper: InputWrapper,
  Field: InputField,
  LeftAddon: InputLeftAddon,
  RightAddon: InputRightAddon,
  Error: InputError,
  HelperText: InputHelperText,
};
