import React from "react";

interface Result {
  optionId: string;
  text: string;
  percentage: number;
}

interface PollResultsProps {
  results: Result[];
}

export const PollResults: React.FC<PollResultsProps> = ({ results }) => {
  return (
    <div>
      <h3>📊 Live Results</h3>

      {results.map((result) => (
        <div key={result.optionId} style={{ marginBottom: "10px" }}>
          <div>{result.text}</div>

          <div
            style={{
              background: "#ddd",
              height: "20px",
              width: "100%",
              position: "relative"
            }}
          >
            <div
              style={{
                background: "#2196f3",
                height: "100%",
                width: `${result.percentage}%`,
                transition: "width 0.5s ease"
              }}
            />
          </div>

          <small>{result.percentage.toFixed(1)}%</small>
        </div>
      ))}
    </div>
  );
};