import React from "react";

const OperationSelector = ({ operations, selectedId, onSelect }) => {
  return (
    <div className="operations-section">
      <h2 className="section-title">Choose an Operation</h2>
      <div className="operations-grid">
        {operations.map((op) => {
          const isSelected = op.id === selectedId;
          return (
            <button
              key={op.id}
              className={`operation-card ${
                isSelected ? "operation-card-selected" : ""
              }`}
              onClick={() => onSelect(op.id)}
              type="button"
            >
              <div className="operation-name">{op.name}</div>
              <div className="operation-description">{op.description}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OperationSelector;
