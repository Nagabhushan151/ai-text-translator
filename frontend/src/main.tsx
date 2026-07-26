// main.tsx
// This is the entry point of our React application.
// It takes the App component and renders it into the "root" div in index.html.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Import global styles (includes Tailwind CSS)

// Find the root DOM element and create a React root
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);