import React from "react";

/**
 * WelcomePage
 * Simple, attractive landing screen with a "Get Started" button.
 */
const WelcomePage = ({ onGetStarted }) => {
  return (
    <div className="welcome-page">
      <div className="welcome-card">
        <h1 className="welcome-title">Statistical Operations Lab</h1>
        <p className="welcome-subtitle">
          Quickly compute mean, median, mode, variance, and standard deviation –
          with clear, step-by-step explanations.
        </p>
        <button className="primary-button" onClick={onGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default WelcomePage;
