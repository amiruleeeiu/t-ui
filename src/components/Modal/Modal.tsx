import CloseIcon from "@/assets/CloseIcon";
import { AnimatePresence, motion } from "framer-motion";
import React, { ReactNode, useRef } from "react";
import { useBodyScrollLock } from "../../hooks";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { cn } from "../../utils/cn";
import Flex from "../Flex/Flex";
import { Heading } from "../Heading";
import { IconButton } from "../IconButton/IconButton";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  placement?: "center" | "top" | "bottom";
  closeOnOverlayClick?: boolean;
  showCloseButton?: boolean;
  className?: string;
}

export interface ModalHeaderProps {
  children: ReactNode;
  className?: string;
}

export interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

export interface ModalFooterProps {
  children: ReactNode;
  className?: string;
}

const ModalHeader: React.FC<ModalHeaderProps> = ({ children, className }) => {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-6 py-4 border-b border-gray-200 text-lg  font-[600] shrink-0",
        className
      )}
    >
      {children}
    </div>
  );
};

const ModalBody: React.FC<ModalBodyProps> = ({ children, className }) => {
  return (
    <div className={cn("px-6 py-4 overflow-y-auto flex-1 text-lg", className)}>
      {children}
    </div>
  );
};

const ModalFooter: React.FC<ModalFooterProps> = ({ children, className }) => {
  return (
    <Flex
      justify="end"
      className={cn(
        " gap-3 px-6 py-3 border-t border-gray-200 shrink-0",
        className
      )}
    >
      {children}
    </Flex>
  );
};

const ModalTitle: React.FC<{ children: ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return (
    <Heading
      size="xl"
      className={cn(" text-gray-800 tracking-wide", className)}
    >
      {children}
    </Heading>
  );
};

const ModalDescription: React.FC<{
  children: ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <p className={cn("text-sm text-gray-600 mt-1", className)}>{children}</p>
  );
};

export const Modal: React.FC<ModalProps> & {
  Header: typeof ModalHeader;
  Body: typeof ModalBody;
  Footer: typeof ModalFooter;
  Title: typeof ModalTitle;
  Description: typeof ModalDescription;
} = ({
  isOpen,
  onClose,
  children,
  size = "md",
  placement = "center",
  closeOnOverlayClick = true,
  showCloseButton = true,
  className,
}) => {
  useBodyScrollLock(isOpen);
  useEscapeKey(onClose);

  const modalRef = useRef<HTMLDivElement>(null);

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]",
  };

  const placements = {
    center: "items-center justify-center",
    top: "items-start justify-center pt-20",
    bottom: "items-end justify-center pb-8",
  };

  const animations = {
    center: {
      initial: { opacity: 0, scale: 0.95, y: 20 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.95, y: 20 },
    },
    top: {
      initial: { opacity: 0, y: -100 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -100 },
    },
    bottom: {
      initial: { opacity: 0, y: 100 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 100 },
    },
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <div
          className={cn("fixed inset-0 z-50 flex p-4", placements[placement])}
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeInOut" }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
            onClick={closeOnOverlayClick ? onClose : undefined}
          />

          {/* Modal */}
          <motion.div
            ref={modalRef}
            initial={animations[placement].initial}
            animate={animations[placement].animate}
            exit={animations[placement].exit}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "relative bg-white rounded-sm shadow-2xl w-full max-h-[90vh] flex flex-col",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              sizes[size],
              className
            )}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
          >
            {/* Close Button */}
            {showCloseButton && (
              <div className="absolute top-3 right-4 z-10">
                <IconButton
                  onClick={onClose}
                  aria-label="Close modal"
                  className="hover:bg-gray-100 transition-colors"
                >
                  <CloseIcon size="lg" />
                </IconButton>
              </div>
            )}

            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
Modal.Title = ModalTitle;
Modal.Description = ModalDescription;
Modal.displayName = "Modal";
ModalHeader.displayName = "Modal.Header";
ModalBody.displayName = "Modal.Body";
ModalFooter.displayName = "Modal.Footer";
ModalTitle.displayName = "Modal.Title";
ModalDescription.displayName = "Modal.Description";
