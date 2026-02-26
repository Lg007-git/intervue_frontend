import { useNavigate } from "react-router-dom";

export const RoleSelectionPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🎯 Live Polling System</h1>

      <button
        onClick={() => navigate("/teacher")}
        style={{ margin: "10px", padding: "10px 20px" }}
      >
        I'm a Teacher
      </button>

      <button
        onClick={() => navigate("/student")}
        style={{ margin: "10px", padding: "10px 20px" }}
      >
        I'm a Student
      </button>
    </div>
  );
};