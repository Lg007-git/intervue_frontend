import { useState } from "react";
import { createPoll } from "../api/api";
import { usePoll } from "../context/PollContext";
import { usePollTimer } from "../hooks/usePollTimer";

export const Teacher = () => {
  const { poll, results } = usePoll();
  const timeLeft = usePollTimer(poll?.endTime);

  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [duration, setDuration] = useState(60);

  const handleCreate = async () => {
    try {
      await createPoll({
        question,
        options: options.map((text) => ({ text })),
        duration,
      });

      window.location.reload(); // state recovery fetch
    } catch (err: any) {
      alert(err.response?.data?.error);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      {!poll && (
        <>
          <h2>Create Poll</h2>

          <input
            placeholder="Question"
            onChange={(e) => setQuestion(e.target.value)}
            style={{ display: "block", marginBottom: "8px", width: "300px" }}
          />

          {options.map((opt, i) => (
            <input
              key={i}
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => {
                const newOpts = [...options];
                newOpts[i] = e.target.value;
                setOptions(newOpts);
              }}
              style={{ display: "block", marginBottom: "4px", width: "200px" }}
            />
          ))}

          <button
            onClick={() => setOptions([...options, ""])}
            style={{ marginRight: "8px" }}
          >
            Add Option
          </button>

          <button onClick={handleCreate}>Start Poll</button>
        </>
      )}

      {poll && (
        <>
          <h2>Live Poll</h2>
          <p>
            <strong>Question:</strong> {poll.question}
          </p>

          <h3>⏳ Time Left: {timeLeft}s</h3>

          <h3>Results:</h3>
          {results.length === 0 && <p>No votes yet</p>}
          {results.map((r) => (
            <p key={r.optionId}>
              {r.text}: {r.percentage.toFixed(1)}%
            </p>
          ))}

          {/* Optional: disable new poll if timer > 0 */}
          <button
            onClick={() => window.location.reload()}
            disabled={timeLeft > 0}
            style={{ marginTop: "10px" }}
          >
            Create New Poll
          </button>
        </>
      )}
    </div>
  );
};