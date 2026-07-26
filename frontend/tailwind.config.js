// tailwind.config.js
// This file configures Tailwind CSS for our project.

/** @type {import('tailwindcss').Config} */
export default {
  // Tells Tailwind which files to scan for class names,
  // so it only generates CSS for classes we actually use (keeps final CSS small).
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // We can add custom colors, fonts, spacing, etc. here later if needed.
    },
  },
  plugins: [],
};