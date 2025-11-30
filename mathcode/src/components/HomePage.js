import React, { useState } from "react";
import { OPERATIONS, getOperationById } from "../utils/operations";
import OperationSelector from "./OperationSelector";
import NumberInputForm from "./NumberInputForm";
import SolutionBox from "./SolutionBox";

/**
 * HomePage
 * Shows the list of operations, input form, and solution box.
 */
const HomePage = () => {
  const [selectedOperationId, setSelectedOperationId] = useState("mean");
  const [solution, setSolution] = useState(null); // { result, steps }
  const [lastNumbers, setLastNumbers] = useState([]); // store last used numbers

  const selectedOperation = getOperationById(selectedOperationId);

  // Called when NumberInputForm successfully parses the numbers
  const handleSolve = (numbersArray) => {
    const operation = getOperationById(selectedOperationId);
    if (!operation) return;

    const operationSolution = operation.solve(numbersArray);

    setLastNumbers(numbersArray);
    setSolution({
      ...operationSolution,
    });
  };

  return (
    <div className="home-page">
      <header className="home-header">
        <h1 className="home-title">Statistical Operations Dashboard</h1>
        <p className="home-subtitle">
          Choose an operation, enter your data, and see how the answer is
          computed step-by-step.
        </p>
      </header>

      <div className="home-layout">
        <section className="home-left">
          <OperationSelector
            operations={OPERATIONS}
            selectedId={selectedOperationId}
            onSelect={setSelectedOperationId}
          />
        </section>

        <section className="home-right">
          <NumberInputForm
            operation={selectedOperation}
            onSolve={handleSolve}
          />
          <SolutionBox
            operation={selectedOperation}
            numbers={lastNumbers}
            solution={solution}
          />
        </section>
      </div>
    </div>
  );
};

export default HomePage;
