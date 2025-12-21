import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Drawer } from "../../components/Drawer/Drawer";
import { IconButton } from "../../components/IconButton/IconButton";
import { componentExamples } from "../data/component-examples";

const componentCategories = {
  "Form Components": [
    "button",
    "input",
    "select",
    "checkbox",
    "radio",
    "textarea",
    "fileupload",
    "switch",
  ],
  "Overlay Components": ["modal", "drawer", "popover", "tooltip", "toast"],
  "Data Display": [
    "card",
    "badge",
    "table",
    "pagination",
    "accordion",
    "tabs",
  ],
  Utility: ["loader", "datepicker"],
};

export function Layout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  // Close drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-gray-200">
        <NavLink to="/" className="text-2xl font-bold text-gray-900 block">
          TUI
        </NavLink>
        <p className="text-sm text-gray-600 mt-1">Component Library</p>
      </div>

      <nav className="p-4">
        {Object.entries(componentCategories).map(([category, components]) => (
          <div key={category} className="mb-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
              {category}
            </h3>
            <div className="space-y-1">
              {components.map((comp) => (
                <NavLink
                  key={comp}
                  to={`/components/${comp}`}
                  className={({ isActive }) =>
                    `w-full block text-left px-3 py-2 rounded-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-blue-100 text-primary-700 font-bold"
                        : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                  onClick={() => setIsMobileOpen(false)}
                >
                  {componentExamples[comp]?.title || comp}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </>
  );

  return (
    <div className="flex h-screen bg-gray-50 flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-20">
        <NavLink to="/" className="text-xl font-bold text-gray-900">
          TUI
        </NavLink>
        <IconButton
          variant="ghost"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12H21M3 6H21M3 18H21"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </IconButton>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0 h-full">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar (Drawer) */}
      <Drawer
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
        position="left"
        size="sm"
      >
        <div className="h-full overflow-y-auto">
          <SidebarContent />
        </div>
      </Drawer>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto h-[calc(100vh-65px)] lg:h-screen">
        <Outlet />
      </div>
    </div>
  );
}
