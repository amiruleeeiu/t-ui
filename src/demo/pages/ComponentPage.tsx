
import { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardBody, CardHeader } from "../../index";
import { componentExamples } from "../data/component-examples";

export function ComponentPage() {
  const { componentId } = useParams();
  const [activeTab, setActiveTab] = useState<{ [key: string]: number }>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const activeComponentData = componentId
    ? componentExamples[componentId]
    : null;

  if (!activeComponentData) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Component Not Found
        </h2>
        <p className="text-gray-600">
          The component "{componentId}" does not exist.
        </p>
      </div>
    );
  }

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          {activeComponentData.title}
        </h2>
        <p className="text-lg text-gray-600">
          {activeComponentData.description}
        </p>
      </div>

      {/* Examples */}
      <div className="space-y-8">
        {activeComponentData.examples.map((example, index) => {
          const currentTab = activeTab[`${componentId}-${index}`] || 0;

          return (
            <Card key={index}>
              <CardHeader>
                <h3 className="text-xl font-semibold text-gray-900">
                  {example.title}
                </h3>
              </CardHeader>
              <CardBody>
                {/* Tabs */}
                <div className="flex border-b border-gray-200 mb-4 pb-3">
                  <button
                    onClick={() =>
                      setActiveTab({
                        ...activeTab,
                        [`${componentId}-${index}`]: 0,
                      })
                    }
                    className={`px-4 py-2  text-sm transition-colors relative rounded-sm font-semibold ${
                      currentTab === 0
                        ? "text-primary-600  bg-gray-200"
                        : "text-gray-600  hover:text-gray-900"
                    }`}
                  >
                    Preview
                    {currentTab === 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                    )}
                  </button>
                  <button
                    onClick={() =>
                      setActiveTab({
                        ...activeTab,
                        [`${componentId}-${index}`]: 1,
                      })
                    }
                    className={`px-4 py-2 font-semibold  text-sm transition-colors rounded-sm relative ${
                      currentTab === 1
                        ? "text-primary-600 bg-gray-200"
                        : "text-gray-600  hover:text-gray-900"
                    }`}
                  >
                    Code
                    {currentTab === 1 && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                    )}
                  </button>
                </div>

                {/* Tab Content */}
                <div className="min-h-[200px]">
                  {currentTab === 0 ? (
                    <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                      {example.component}
                    </div>
                  ) : (
                    <div className="relative">
                      <button
                        onClick={() => copyCode(example.code)}
                        className="absolute top-2 right-2 px-3 py-1 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded transition-colors z-10"
                      >
                        {copiedCode === example.code ? "✓ Copied!" : "Copy"}
                      </button>
                      <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-sm">
                        <code>{example.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
