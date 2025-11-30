import React, { useState } from "react";

/**
 * Parse ungrouped numerical input
 * Example: "2 4 5, 8" → [2,4,5,8]
 */
const parseNumbers = (input) => {
  const cleaned = input.trim();
  if (!cleaned) return [];

  const parts = cleaned.split(/[\s,]+/);

  const numbers = parts.map((part) => {
    const value = Number(part);
    if (Number.isNaN(value)) {
      throw new Error(
        "Invalid number detected. Use commas or spaces between values."
      );
    }
    return value;
  });

  return numbers;
};

/**
 * Parse grouped data input
 * Expected Format:
 *   10-20:5
 *   20-30:12
 */
const parseGroupedData = (input) => {
  const lines = input.trim().split("\n");

  if (lines.length === 0) {
    throw new Error("Grouped data cannot be empty.");
  }

  return lines.map((line) => {
    const [rangePart, freqPart] = line.split(":");

    if (!rangePart || !freqPart) {
      throw new Error(
        "Invalid format. Use lower-upper:frequency (example: 10-20:5)"
      );
    }

    const [lower, upper] = rangePart.split("-").map(Number);
    const frequency = Number(freqPart);

    if (Number.isNaN(lower) || Number.isNaN(upper) || Number.isNaN(frequency)) {
      throw new Error("Invalid format. Ensure values are numeric.");
    }

    return {
      range: `${lower}-${upper}`,
      lower,
      upper,
      midpoint: (lower + upper) / 2,
      frequency,
    };
  });
};

/**
 * NumberInputForm Component
 */
const NumberInputForm = ({ operation, onSolve }) => {
  const [rawInput, setRawInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    try {
      let parsedData;

      // Choose parser based on operation type
      if (operation?.type === "grouped") {
        parsedData = parseGroupedData(rawInput);
      } else {
        parsedData = parseNumbers(rawInput);
      }

      if (parsedData.length === 0) {
        setError("Please enter valid input before calculating.");
        return;
      }

      onSolve(parsedData);
    } catch (err) {
      setError(err.message || "Invalid input.");
    }
  };

  return (
    <div className="input-section">
      <h2 className="section-title">
        Input Data {operation ? `– ${operation.name}` : ""}
      </h2>

      <form onSubmit={handleSubmit} className="number-input-form">
        <label className="input-label" htmlFor="numbers">
          {operation?.type === "grouped"
            ? "Enter grouped intervals (one per line):"
            : "Enter numbers (comma or space separated):"}
        </label>

        <textarea
          className="input-textarea"
          placeholder={
            operation?.type === "grouped"
              ? `Enter grouped format: lower-upper:frequency
Example:
10-20:5
20-30:12
30-40:8`
              : `Example: 2 4 5 8 9 10`
          }
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
        />

        <p className="input-hint">
          {operation?.type === "grouped"
            ? "Format: lower-upper:frequency (one interval per line)"
            : 'Example: "1, 2, 3, 4.5, 6" or "1 2 3 4.5 6"'}
        </p>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="primary-button">
          Calculate
        </button>
      </form>
    </div>
  );
};

export default NumberInputForm;
