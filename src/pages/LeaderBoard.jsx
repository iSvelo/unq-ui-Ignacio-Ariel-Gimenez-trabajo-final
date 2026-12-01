import { getScores } from "../utils/leaderBoard";
import BoardScores from "../components/BoardScores/BoardScores";
import Button from "../components/Button/Button";
import { useNavigate } from "react-router";
import "../styles/leaderBoard.css"

const LeaderBoard = () => {
    const scores = getScores();
    const navigate = useNavigate()

    if (scores.length === 0) {
        return (
            <div className="leaderBoard">
                <h1>TOP 10 PUNTAJES</h1>
                <p>Aun no hay puntuaciones</p>
                <Button type="button" className="LeaderBoard--button" onClick={() => navigate("/")}>Jugar</Button>
            </div>
        )
    }

    return (
        <div className="leaderBoard">
            <h1>TOP 10 PUNTAJES</h1>
            <BoardScores scores={scores} />
            <Button type="button" className="LeaderBoard--button" onClick={() => navigate("/")}>Jugar</Button>
        </div>
    )
}

export default LeaderBoard