import { BrowserRouter, Route, Routes } from "react-router";
import GameWord from "./pages/GameWord";
import GameOver from "./pages/GameOver";
import LeaderBoard from "./pages/LeaderBoard";

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GameWord/>} />
        <Route path="/GameWord-Over" element={<GameOver />} />
        <Route path="/leaderboard" element={<LeaderBoard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
