import "./App.css";
import { Routes, Route } from "react-router-dom";
import LobbyScreen from "./pages/LobbyScreen";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LobbyScreen />} />
      <Route path="/*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
}

export default App;
