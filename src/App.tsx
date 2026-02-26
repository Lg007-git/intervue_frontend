import { PollProvider } from "./context/PollContext";
import { Teacher } from "./pages/Teacher";
import { Student } from "./pages/Student";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RoleSelectionPage } from "./pages/RoleSelectionPage";

function App() {
  return (
    <PollProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RoleSelectionPage />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/student" element={<Student />} />
        </Routes>
      </BrowserRouter>
    </PollProvider>
  );
}

export default App;