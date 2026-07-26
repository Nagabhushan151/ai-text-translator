// App.tsx
// This is the root component of our app.
// Since we don't want a routing library (kept simple), we use basic React state
// to switch between the Welcome page and the Translator page.

import { useState } from "react";
import WelcomePage from "./pages/WelcomePage";
import TranslatorPage from "./pages/TranslatorPage";

function App() {
  // "currentPage" tracks which page is currently visible.
  // It starts on "welcome" since that's the first page the user sees.
  const [currentPage, setCurrentPage] = useState<"welcome" | "translator">("welcome");

  // This function is passed to WelcomePage so the "Let's Start" button
  // can switch the view to the Translator page.
  const goToTranslator = () => {
    setCurrentPage("translator");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Conditionally render the correct page based on currentPage state */}
      {currentPage === "welcome" ? (
        <WelcomePage onStart={goToTranslator} />
      ) : (
        <TranslatorPage />
      )}
    </div>
  );
}

export default App;