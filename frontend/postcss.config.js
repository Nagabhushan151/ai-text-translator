// postcss.config.js
// PostCSS is required by Tailwind to process our CSS.
// This file tells PostCSS which plugins to use.

export default {
  plugins: {
    tailwindcss: {},   // Processes Tailwind's utility classes
    autoprefixer: {},  // Automatically adds vendor prefixes (e.g., -webkit-) for browser compatibility
  },
};