import { getScores } from "../utils/leaderBoard";
import BoardScores from "../components/BoardScores/BoardScores";
import Button from "../components/Button/Button";
import { useNavigate, useLocation } from "react-router";
import "../styles/leaderBoard.css"

const LeaderBoard = () => {
    const scores = getScores();
    const navigate = useNavigate()
    const { state } = useLocation();

    return (
        <div className="leaderBoard">
            <h1>TOP 10 PUNTAJES</h1>
            {scores.length === 0
                ? <p>Aun no hay puntuaciones</p>
                : <BoardScores scores={scores} />
            }

            <div className="LeaderBoard--actions">
                {state && (<Button type="button" onClick={() => navigate("/gameWord-Over", { state })}>Volver a mi puntaje</Button>)}
                <Button type="button" onClick={() => navigate("/")}>Jugar</Button>
            </div>
        </div>
    )
}

export default LeaderBoard