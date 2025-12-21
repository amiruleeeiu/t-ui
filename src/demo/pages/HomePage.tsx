
export function HomePage() {
  return (
    <div className="max-w-4xl mx-auto p-12 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">
        Welcome to TUI Component Library
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        A modern, fully customizable React component library built with Tailwind
        CSS.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Modern Design</h3>
          <p className="text-gray-600">
            Clean and modern aesthetic that looks great out of the box.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Customizable</h3>
          <p className="text-gray-600">
            Built with Tailwind CSS for easy customization and theming.
          </p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Accessible</h3>
          <p className="text-gray-600">
            Follows WAI-ARIA patterns for maximum accessibility.
          </p>
        </div>
      </div>
      <p className="mt-12 text-gray-500">
        Select a component from the sidebar to view examples and usage.
      </p>
    </div>
  );
}
