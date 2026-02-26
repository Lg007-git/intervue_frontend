import React from "react";

interface Option {
  _id: string;
  text: string;
}

interface PollQuestionProps {
  question: string;
  options: Option[];
  selectedOption: string | null;
  onSelect: (optionId: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  timeLeft: number;
}

export const PollQuestion: React.FC<PollQuestionProps> = ({
  question,
  options,
  selectedOption,
  onSelect,
  onSubmit,
  disabled,
  timeLeft
}) => {
  return (
    <div>
      <h2>{question}</h2>
      <h3>⏳ Time Left: {timeLeft}s</h3>

      {options.map((option) => (
        <div key={option._id} style={{ marginBottom: "8px" }}>
          <button
            onClick={() => onSelect(option._id)}
            disabled={disabled}
            style={{
              background:
                selectedOption === option._id ? "#4caf50" : "#eee",
              padding: "8px 12px",
              cursor: disabled ? "not-allowed" : "pointer"
            }}
          >
            {option.text}
          </button>
        </div>
      ))}

      <button
        onClick={onSubmit}
        disabled={!selectedOption || disabled}
        style={{ marginTop: "10px" }}
      >
        Submit Answer
      </button>
    </div>
  );
};