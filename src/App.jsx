import { BrowserRouter, Route, Routes } from "react-router";
import GameWord from "./pages/GameWord";
import GameOver from "./pages/GameOver";
import LeaderBoard from "./pages/LeaderBoard";
import BadRequest from "./pages/BadRequest";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GameWord/>} />
        <Route path="/gameWord-Over" element={<GameOver />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
        <Route path="*" element={<BadRequest />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
