import CloseIcon from "@/assets/CloseIcon";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useDropdownPosition } from "../../hooks/useDropdownPosition";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { cn } from "../../utils/cn";
import { IconButton } from "../IconButton/IconButton";

interface PopoverContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

const PopoverContext = createContext<PopoverContextValue | undefined>(
  undefined
);

const usePopoverContext = () => {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error("Popover components must be used within Popover. Root");
  }
  return context;
};

// Root Component
interface PopoverRootProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const PopoverRoot = ({
  children,
  defaultOpen = false,
  onOpenChange,
}: PopoverRootProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const triggerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const open = useCallback(() => {
    setIsOpen(true);
    onOpenChange?.(true);
  }, [onOpenChange]);

  const close = useCallback(() => {
    setIsOpen(false);
    onOpenChange?.(false);
  }, [onOpenChange]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const newValue = !prev;
      onOpenChange?.(newValue);
      return newValue;
    });
  }, [onOpenChange]);

  // Use custom hooks
  useEscapeKey(close);

  // Close on outside click (manual implementation since we need to check both refs)
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        contentRef.current &&
        !contentRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        close();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, close]);

  return (
    <PopoverContext.Provider
      value={{ isOpen, open, close, toggle, triggerRef, contentRef }}
    >
      <div className="relative inline-block">{children}</div>
    </PopoverContext.Provider>
  );
};

// Trigger Component
interface PopoverTriggerProps {
  children: React.ReactElement;
  asChild?: boolean;
}

const PopoverTrigger = ({ children, asChild = false }: PopoverTriggerProps) => {
  const { toggle, triggerRef } = usePopoverContext();

  if (asChild) {
    return React.cloneElement(children, {
      // @ts-ignore - ref forwarding through cloneElement
      ref: triggerRef,
      onClick: (e: React.MouseEvent) => {
        (children.props as any).onClick?.(e);
        toggle();
      },
    } as any);
  }

  return (
    <button
      ref={triggerRef as React.RefObject<HTMLButtonElement | null>}
      onClick={toggle}
      type="button"
      className="inline-flex items-center justify-center"
    >
      {children}
    </button>
  );
};

// Content Component
interface PopoverContentProps {
  children: React.ReactNode;
  className?: string;
  position?: "top" | "bottom" | "left" | "right" | "auto";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
  autoHeight?: number;
}

const PopoverContent = ({
  children,
  className,
  position = "bottom",
  align = "center",
  sideOffset = 8,
  alignOffset = 0,
  autoHeight = 240,
}: PopoverContentProps) => {
  const { isOpen, contentRef, triggerRef } = usePopoverContext();
  const [styles, setStyles] = useState<React.CSSProperties>({});
  const [actualPosition, setActualPosition] = useState(position);

  // Use dropdown position hook for auto positioning
  const { openUpward } = useDropdownPosition({
    isOpen,
    triggerRef,
    dropdownHeight: autoHeight,
  });

  useEffect(() => {
    if (position === "auto") {
      setActualPosition(openUpward ? "top" : "bottom");
    } else {
      setActualPosition(position);
    }
  }, [position, openUpward]);

  useEffect(() => {
    if (!isOpen || !contentRef.current) return;

    const updatePosition = () => {
      const content = contentRef.current;
      if (!content) return;

      const trigger = content.parentElement;
      if (!trigger) return;

      const triggerRect = trigger.getBoundingClientRect();
      const contentRect = content.getBoundingClientRect();

      let top = 0;
      let left = 0;

      // Position based on side
      switch (actualPosition) {
        case "top":
          top = -contentRect.height - sideOffset;
          break;
        case "bottom":
          top = triggerRect.height + sideOffset;
          break;
        case "left":
          left = -contentRect.width - sideOffset;
          break;
        case "right":
          left = triggerRect.width + sideOffset;
          break;
      }

      // Align based on alignment
      if (actualPosition === "top" || actualPosition === "bottom") {
        switch (align) {
          case "start":
            left = alignOffset;
            break;
          case "center":
            left = (triggerRect.width - contentRect.width) / 2 + alignOffset;
            break;
          case "end":
            left = triggerRect.width - contentRect.width + alignOffset;
            break;
        }
      } else {
        switch (align) {
          case "start":
            top = alignOffset;
            break;
          case "center":
            top = (triggerRect.height - contentRect.height) / 2 + alignOffset;
            break;
          case "end":
            top = triggerRect.height - contentRect.height + alignOffset;
            break;
        }
      }

      setStyles({ top: `${top}px`, left: `${left}px` });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
    };
  }, [isOpen, actualPosition, align, sideOffset, alignOffset]);

  if (!isOpen) return null;

  return (
    <div
      ref={contentRef}
      style={styles}
      className={cn(
        "absolute z-50",
        "bg-white rounded-md shadow-lg border border-gray-200",
        "animate-in fade-in-0 zoom-in-95",
        "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        actualPosition === "top" && "slide-in-from-bottom-2",
        actualPosition === "bottom" && "slide-in-from-top-2",
        actualPosition === "left" && "slide-in-from-right-2",
        actualPosition === "right" && "slide-in-from-left-2",
        className
      )}
      data-state={isOpen ? "open" : "closed"}
    >
      {children}
    </div>
  );
};

// Header Component
interface PopoverHeaderProps {
  children: React.ReactNode;
  className?: string;
}

const PopoverHeader = ({ children, className }: PopoverHeaderProps) => {
  return (
    <div className={cn("px-4 py-3 border-b border-gray-200", className)}>
      {children}
    </div>
  );
};

// Body Component
interface PopoverBodyProps {
  children: React.ReactNode;
  className?: string;
}

const PopoverBody = ({ children, className }: PopoverBodyProps) => {
  return <div className={cn("px-4 py-3", className)}>{children}</div>;
};

// Footer Component
interface PopoverFooterProps {
  children: React.ReactNode;
  className?: string;
}

const PopoverFooter = ({ children, className }: PopoverFooterProps) => {
  return (
    <div className={cn("px-4 py-3 border-t border-gray-200", className)}>
      {children}
    </div>
  );
};

// Close Button Component
interface PopoverCloseProps {
  children?: React.ReactNode;
  className?: string;
}

const PopoverClose = ({ children, className }: PopoverCloseProps) => {
  const { close } = usePopoverContext();

  return (
    <IconButton onClick={close} type="button" className={cn(className)}>
      {children || <CloseIcon />}
    </IconButton>
  );
};

// Arrow Component (optional decorative arrow)
interface PopoverArrowProps {
  className?: string;
}

const PopoverArrow = ({ className }: PopoverArrowProps) => {
  return (
    <div
      className={cn(
        "absolute w-2 h-2 bg-white border-l border-t border-gray-200",
        "rotate-45 -translate-x-1/2 -translate-y-1/2",
        className
      )}
    />
  );
};

// Export compound component
export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Header: PopoverHeader,
  Body: PopoverBody,
  Footer: PopoverFooter,
  Close: PopoverClose,
  Arrow: PopoverArrow,
};
