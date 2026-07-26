// vite.config.ts
// This file configures Vite, the build tool and dev server for our React + TypeScript app.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // Enables React support in Vite (JSX transform + Fast Refresh for instant updates during development)
  plugins: [react()],
});