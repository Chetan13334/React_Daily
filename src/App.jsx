import { Routes, Route, useNavigate } from "react-router-dom";
import Welcome from "./Components/Welcome";

function App() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>App Page</h1>
      <button onClick={() => navigate("/welcome")}>
        Go to Welcome Page
      </button>
   
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
      </Routes>
    </div>
  );
}

export default App;
