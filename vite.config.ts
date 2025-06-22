import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { copyFileSync } from "fs";

// https://vitejs.dev/config/
export default defineConfig(() => {
  return {
    base: "./",
    server: {
      host: "::",
      port: 8080,
      historyApiFallback: true, // Added to handle client-side routing
    },
    plugins: [
      react(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    publicDir: "public",
    build: {
      outDir: "dist",
      rollupOptions: {
        input: {
          main: "index.html",
        },
        output: {
          manualChunks: {
            vendor: ["react", "react-dom", "react-router-dom"], // Split vendor libraries
          },
        },
      },
      chunkSizeWarningLimit: 1000, // Adjust the warning limit
    },
  };
});
