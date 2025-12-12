import { motion } from "framer-motion";
import React, { ReactNode, useState } from "react";
import { cn } from "../../utils/cn";

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  variant?: "line" | "enclosed" | "soft";
  className?: string;
  onChange?: (tabId: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab,
  variant = "line",
  className,
  onChange,
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)?.content;

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "flex gap-1",
          variant === "line" && "border-b border-gray-200",
          variant === "enclosed" && "border-b border-gray-200",
          variant === "soft" && "bg-gray-100 rounded-lg p-1"
        )}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && handleTabChange(tab.id)}
              className={cn(
                "relative px-4 py-2 font-medium text-sm transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-t-lg",
                variant === "line" &&
                  (isActive
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-gray-900"),
                variant === "enclosed" &&
                  (isActive
                    ? "bg-white border-t border-l border-r border-gray-200 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"),
                variant === "soft" &&
                  (isActive
                    ? "bg-white text-blue-600 shadow-sm rounded-md"
                    : "text-gray-600 hover:text-gray-900"),
                tab.disabled && "opacity-50 cursor-not-allowed"
              )}
              disabled={tab.disabled}
            >
              {tab.label}
              {variant === "line" && isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-4">{activeTabContent}</div>
    </div>
  );
};

Tabs.displayName = "Tabs";
