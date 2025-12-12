import react from "@vitejs/plugin-react";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isLib = mode === "lib";

  return {
    plugins: [
      react(),
      ...(isLib
        ? [
            dts({
              insertTypesEntry: true,
              include: [
                "src/components/**/*.{ts,tsx}",
                "src/index.ts",
                "src/utils/**/*.ts",
                "src/hooks/**/*.ts",
                "src/contexts/**/*.tsx",
              ],
            }),
          ]
        : []),
    ],
    ...(isLib
      ? {
          build: {
            lib: {
              entry: resolve(__dirname, "src/index.ts"),
              name: "TUI",
              formats: ["es", "cjs"],
              fileName: (format) => `index.${format === "es" ? "js" : "cjs"}`,
            },
            rollupOptions: {
              external: [
                "react",
                "react-dom",
                "react/jsx-runtime",
                "framer-motion",
                "clsx",
                "date-fns",
                "react-day-picker",
              ],
              output: {
                globals: {
                  react: "React",
                  "react-dom": "ReactDOM",
                  "framer-motion": "framerMotion",
                },
              },
            },
          },
        }
      : {}),
  };
});
