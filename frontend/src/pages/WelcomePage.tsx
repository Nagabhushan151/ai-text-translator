// WelcomePage.tsx
// This is the first page the user sees.
// It shows a small icon, the app name, a short introduction, and a "Let's Start" button.

interface WelcomePageProps {
  // Function passed down from App.tsx to switch to the Translator page
  onStart: () => void;
}

function WelcomePage({ onStart }: WelcomePageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      {/* Small language translation icon (using a simple emoji to keep things beginner-friendly) */}
      <div className="mb-4 text-6xl">🌐</div>

      {/* App name */}
      <h1 className="mb-2 text-3xl font-bold text-gray-800">AI Text Translator</h1>

      {/* Small introduction */}
      <p className="mb-8 max-w-md text-gray-600">
        Instantly translate text into any language using AI. Just type,
        choose a language, and get your translation in seconds.
      </p>

      {/* Let's Start button - calls onStart to switch to the Translator page */}
      <button
        onClick={onStart}
        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
      >
        Let's Start
      </button>
    </div>
  );
}

export default WelcomePage;