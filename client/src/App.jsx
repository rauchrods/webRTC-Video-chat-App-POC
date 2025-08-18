import "./App.css";
import { Routes, Route } from "react-router-dom";
import LobbyScreen from "./pages/LobbyScreen";
import RoomPage from "./pages/RoomPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LobbyScreen />} />
      <Route path="/room/:id" element={<RoomPage />} />
      {/* Add other routes as needed */}
      <Route path="/*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
}

export default App;
