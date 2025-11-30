import React from "react";

/**
 * Helper to format numbers nicely.
 */
const formatNumber = (value) => {
  if (typeof value !== "number") return String(value);
  return Number.isInteger(value) ? value.toString() : value.toFixed(4);
};

/**
 * SolutionBox
 * Displays the result and step-by-step explanation.
 */
const SolutionBox = ({ operation, numbers, solution }) => {
  const hasSolution = solution && operation;

  let resultDisplay = "—";
  if (hasSolution) {
    const result = solution.result;
    if (Array.isArray(result)) {
      resultDisplay = result.map(formatNumber).join(", ");
    } else if (typeof result === "number") {
      resultDisplay = formatNumber(result);
    } else if (result != null) {
      resultDisplay = String(result);
    }
  }

  return (
    <div className="solution-section">
      <h2 className="section-title">Solution</h2>
      <div className="solution-card">
        {!hasSolution ? (
          <p className="muted-text">
            Choose an operation, enter your numbers, and click
            &quot;Calculate&quot; to see the steps.
          </p>
        ) : (
          <>
            <div className="solution-header">
              <span className="solution-operation-name">{operation.name}</span>
              <span className="solution-result-label">Result:</span>
              <span className="solution-result-value">{resultDisplay}</span>
            </div>

            {numbers && numbers.length > 0 && (
              <p className="solution-numbers">
                <strong>Input data:</strong> {numbers.join(", ")}
              </p>
            )}

            <div className="solution-steps">
              <h3 className="solution-steps-title">Step-by-step explanation</h3>
              <ol>
                {solution.steps.map((step, index) => (
                  <li key={index} className="solution-step">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SolutionBox;
