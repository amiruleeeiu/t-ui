import { createContext, ReactNode, useContext, useState } from "react";

// Types
interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
  variant: TabVariant;
}

type TabVariant = "default" | "underline" | "pills";

interface TabsProps {
  children: ReactNode;
  defaultValue: string;
  variant?: TabVariant;
  className?: string;
}

interface TabsListProps {
  children: ReactNode;
  className?: string;
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  className?: string;
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
  className?: string;
}

// Tabs Context
const TabsContext = createContext<TabsContextType | null>(null);

const useTabs = (): TabsContextType => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tabs components must be used within Tabs");
  }
  return context;
};

// Main Tabs Container
export const Tabs = ({
  children,
  defaultValue,
  variant = "default",
  className = "",
}: TabsProps) => {
  const [activeTab, setActiveTab] = useState<string>(defaultValue);

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab, variant }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
};

// TabsList - Container for tab buttons
const TabsList = ({ children, className = "" }: TabsListProps) => {
  const { variant } = useTabs();

  const baseStyles = "flex items-center";
  const variantStyles: Record<TabVariant, string> = {
    default: "border-b border-b-gray-300",
    underline: "gap-8 border-b border-gray-300",
    pills: "bg-gray-100 p-1 rounded-sm gap-1",
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
};

// TabsTrigger - Individual tab button
const TabsTrigger = ({ value, children, className = "" }: TabsTriggerProps) => {
  const { activeTab, setActiveTab, variant } = useTabs();
  const isActive = activeTab === value;

  const baseStyles =
    "px-4 py-2 text-sm font-medium transition-all cursor-pointer select-none";

  const variantStyles: Record<TabVariant, string> = {
    default: isActive
      ? "bg-white text-gray-900 border border-gray-300 border-b-0 rounded-t-sm mb-[-1px] relative z-10"
      : "text-gray-600 hover:text-gray-900 border border-transparent border-b-0 mb-[-1px]",
    underline: isActive
      ? "text-gray-900 border-b-2 border-gray-900 -mb-px"
      : "text-gray-600 hover:text-gray-900 border-b-2 border-transparent -mb-px",
    pills: isActive
      ? "bg-white text-gray-900 shadow-sm rounded-sm"
      : "text-gray-600 hover:text-gray-900",
  };

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// TabsContent - Content panel
const TabsContent = ({ value, children, className = "" }: TabsContentProps) => {
  const { activeTab } = useTabs();

  if (activeTab !== value) return null;

  return <div className={`py-6 ${className}`}>{children}</div>;
};

// Add compound components to Tabs
Tabs.List = TabsList;
Tabs.Trigger = TabsTrigger;
Tabs.Content = TabsContent;
