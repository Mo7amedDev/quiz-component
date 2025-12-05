import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts"; // ← import the plugin
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true, // adds entry in package.json for types
      outDir: "dist/types",   // folder where .d.ts files go
      copyDtsFiles: true,     // copy non-generated .d.ts files
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "MyUILibrary4",
      fileName: (format) => `quiz-component.${format}.js`,
      formats: ["es", "cjs", "umd"], // include UMD if you need it
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "tailwindcss",
        "framer-motion",
        "lucide-react",
      ],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "framer-motion": "framerMotion",
          "lucide-react": "lucideReact",
        },
      },
    },
  },
});
