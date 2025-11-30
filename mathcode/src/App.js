import React, { useState } from "react";
import WelcomePage from "./components/WelcomePage";
import HomePage from "./components/HomePage";
import "./styles.css";

/**
 * Root App component
 * Handles switching between Welcome screen and Home page.
 */
function App() {
  const [isWelcomeVisible, setIsWelcomeVisible] = useState(true);

  return (
    <div className="app-root">
      {isWelcomeVisible ? (
        <WelcomePage onGetStarted={() => setIsWelcomeVisible(false)} />
      ) : (
        <HomePage />
      )}
    </div>
  );
}

export default App;
