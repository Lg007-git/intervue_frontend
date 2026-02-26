import { useState, useEffect } from "react";
import { usePoll } from "../context/PollContext";
import { usePollTimer } from "../hooks/usePollTimer";
import { useSocket } from "../hooks/useSocket";
import { PollQuestion } from "../components/PollQuestion";
import { useNavigate } from "react-router-dom";

export const Student = () => {
  const { poll } = usePoll();
  const socketRef = useSocket();
  const navigate = useNavigate();

  const [name, setName] = useState<string | null>(
    sessionStorage.getItem("studentName")
  );
  const [tempName, setTempName] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const timeLeft = usePollTimer(poll?.endTime);

  // Check sessionStorage for previous submission
  useEffect(() => {
    if (poll && name) {
      const key = `submitted_${poll._id}_${name}`;
      const stored = sessionStorage.getItem(key);
      if (stored === "true") {
        setSubmitted(true);
      }
    }
  }, [poll, name]);

  // Save name
  const handleNameSubmit = () => {
    if (!tempName.trim()) {
      alert("Name is required");
      return;
    }
    sessionStorage.setItem("studentName", tempName.trim());
    setName(tempName.trim());
  };

  // Submit vote
  const submitVote = () => {
    if (!selected || !name || !poll) return;

    const key = `submitted_${poll._id}_${name}`;
    socketRef.current?.emit(
      "vote:submit",
      {
        pollId: poll._id,
        optionId: selected,
        studentName: name
      },
      (response: any) => {
        if (response.error) {
          alert(response.error);
        } else {
          setSubmitted(true);
          sessionStorage.setItem(key, "true"); // Persist submission
        }
      }
    );
  };

  if (!poll) return <h2>No active poll</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => navigate("/")}>Back</button>

      {/* STEP 1: Name Input */}
      {!name && (
        <div style={{ marginTop: "50px" }}>
          <h2>Enter Your Name</h2>
          <input
            value={tempName}
            onChange={(e) => setTempName(e.target.value)}
            placeholder="Your name"
            style={{ padding: "8px" }}
          />
          <button
            onClick={handleNameSubmit}
            style={{ marginLeft: "10px", padding: "8px 12px" }}
          >
            Continue
          </button>
        </div>
      )}

      {/* STEP 2: Poll Question with Timer */}
      {name && timeLeft > 0 && (
        <>

          <PollQuestion
            question={poll.question}
            options={poll.options}
            selectedOption={selected}
            onSelect={setSelected}
            onSubmit={submitVote}
            disabled={submitted || timeLeft === 0} // disable if submitted
            timeLeft={timeLeft}
          />
        </>
      )}

      {/* STEP 3: After Submission */}
      {name && submitted && (
        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <h2>✅ Your answer has been submitted</h2>
          <p>Please wait for the teacher to close the poll.</p>
        </div>
      )}

      {/* STEP 4: Time Up */}
      {name && !submitted && timeLeft === 0 && (
        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <h3>⏳ Time is up!</h3>
          <p>You did not submit an answer.</p>
        </div>
      )}
    </div>
  );
};