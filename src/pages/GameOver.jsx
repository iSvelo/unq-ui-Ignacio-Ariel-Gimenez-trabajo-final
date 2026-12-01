import { useLocation, Navigate, useNavigate  } from "react-router";
import "../styles/gameOver.css"
import Button from "../components/Button/Button";
import SaveScore from "../components/SaveScore/SaveScore"

const GameOver = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state) return <Navigate to="/" />;

    const handleSaved = () => {
        navigate("/gameWord-Over", { replace: true, state: { ...state, saved: true } });
    };


    return(
        <div className="gameOver">
            <h1>FIN DEL JUEGO</h1>
            <div className="GameOver--stats">
                <div className="GameOver--stat">
                    <span className="GameOver--number">{state.score}</span>
                    <span className="GameOver--label">PUNTAJE FINAL</span>
                </div>
                <div className="GameOver--stat">
                    <span className="GameOver--number">{state.chain.length}</span>
                    <span className="GameOver--label">CANTIDAD PALABRAS</span>
                </div>
            </div>
            <h2 className="GameOver--subtitle">PALABRAS USADAS</h2>
            <ul className="GameOver--chain">
                {state.chain.map((word) => (
                    <li key={word} className="GameOver--word">{word}</li>
                ))}
            </ul>
            <div className="GameOver--actions">
                <SaveScore score={state.score} words={state.chain.length} alreadySaved={state.saved} onSaved={handleSaved} />
                <Button type="button" className="GameOver--button" onClick={() => navigate("/")}>Jugar de nuevo</Button>
                <Button type="button" className="GameOver--button" onClick={() => navigate("/leaderboard", { state })}>Ver puntajes</Button>
            </div>
        </div>
    )
}

export default GameOver