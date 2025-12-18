import CloseIcon from "@/assets/CloseIcon";
import DownArrow from "@/assets/DownArrow";
import { AnimatePresence, motion } from "framer-motion";
import { SelectHTMLAttributes, forwardRef, useRef, useState } from "react";
import { useClickOutside } from "../../hooks/useClickOutside";
import { useDropdownPosition } from "../../hooks/useDropdownPosition";
import { cn } from "../../utils/cn";
import { Checkbox } from "../Checkbox";
import { Input } from "../Input";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  label?: string;
  error?: string;
  options: SelectOption[];
  searchable?: boolean;
  onChange?: (value: string | string[]) => void;
  value?: string | string[];
  placeholder?: string;
  isMulti?: boolean;
}

export const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      label,
      error,
      options,
      searchable = false,
      onChange,
      value,
      placeholder = "Select an option",
      disabled,
      className,
      isMulti = false,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false));
    const buttonRef = useRef<HTMLButtonElement>(null);

    const { openUpward } = useDropdownPosition({
      isOpen,
      triggerRef: buttonRef,
      dropdownHeight: 240,
    });

    const selectedValues = isMulti ? (Array.isArray(value) ? value : []) : [];
    const selectedOption = !isMulti
      ? options.find((opt) => opt.value === value)
      : null;
    const selectedOptions = isMulti
      ? options.filter((opt) => selectedValues.includes(opt.value))
      : [];

    const filteredOptions = searchable
      ? options.filter((opt) =>
          opt.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : options;

    const handleSelect = (optionValue: string) => {
      if (isMulti) {
        const newValues = selectedValues.includes(optionValue)
          ? selectedValues.filter((v) => v !== optionValue)
          : [...selectedValues, optionValue];
        onChange?.(newValues);
        setSearchTerm("");
      } else {
        onChange?.(optionValue);
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    const handleRemove = (optionValue: string, e: React.MouseEvent) => {
      e.stopPropagation();
      if (isMulti) {
        const newValues = selectedValues.filter((v) => v !== optionValue);
        onChange?.(newValues);
      }
    };

    return (
      <div className="w-full" ref={ref}>
        {label && (
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
          </label>
        )}
        <div className="relative" ref={dropdownRef}>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => !disabled && setIsOpen(!isOpen)}
            className={cn(
              "w-full py-1.5 px-2.5 text-left border rounded-sm transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
              "disabled:bg-gray-100 disabled:cursor-not-allowed",
              error
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 hover:border-gray-400",
              className
            )}
            disabled={disabled}
          >
            {isMulti ? (
              <div className="flex flex-wrap gap-1">
                {selectedOptions.length > 0 ? (
                  selectedOptions.map((opt) => (
                    <span
                      key={opt.value}
                      className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blue-100 text-blue-700 text-sm rounded-sm"
                    >
                      {opt.label}
                      <button
                        type="button"
                        onClick={(e) => handleRemove(opt.value, e)}
                        className="hover:text-blue-900 p-.5 hover:bg-blue-200 rounded-full flex items-center"
                      >
                        <CloseIcon size="xs" />
                      </button>
                    </span>
                  ))
                ) : (
                  <span className="text-gray-400 text-sm">{placeholder}</span>
                )}
              </div>
            ) : (
              <span
                className={
                  selectedOption
                    ? "text-gray-900  text-sm"
                    : "text-gray-400  text-sm"
                }
              >
                {selectedOption ? selectedOption.label : placeholder}
              </span>
            )}
            <span className="absolute right-3 top-1/2 -translate-y-1/2">
              {selectedOptions.length > 0 || selectedOption ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange?.([]);
                    setIsOpen(false);
                  }}
                  className="flex items-center hover:text-blue-800"
                >
                  <CloseIcon />
                </button>
              ) : (
                <DownArrow
                  className={cn("transition-transform", isOpen && "rotate-180")}
                />
              )}
            </span>
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: openUpward ? 10 : -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: openUpward ? 10 : -10 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "absolute z-50 w-full bg-white border border-gray-300 rounded-sm shadow-lg max-h-60 overflow-auto",
                  openUpward ? "bottom-full mb-1" : "top-full mt-1"
                )}
              >
                {searchable && (
                  <div className="p-2 border-b border-b-gray-200">
                    <Input.Root size="sm">
                      <Input.Field
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </Input.Root>
                  </div>
                )}
                <div className="py-1">
                  {filteredOptions.length === 0 ? (
                    <div className="px-3 py-2 text-sm text-gray-500">
                      No options found
                    </div>
                  ) : (
                    filteredOptions.map((option) => {
                      const isSelected = isMulti
                        ? selectedValues.includes(option.value)
                        : option.value === value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() =>
                            !option.disabled && handleSelect(option.value)
                          }
                          className={cn(
                            "w-full px-3 py-2 text-left text-sm transition-colors flex items-center gap-4 border-b border-b-gray-200",
                            "hover:bg-gray-50",
                            isSelected && "bg-blue-50 text-blue-700",
                            option.disabled && "opacity-50 cursor-not-allowed"
                          )}
                          disabled={option.disabled}
                        >
                          {isMulti && <Checkbox checked={isSelected} />}
                          <span>{option.label}</span>
                        </button>
                      );
                    })
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
