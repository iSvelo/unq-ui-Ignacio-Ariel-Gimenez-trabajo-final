import "./FinalScore.css"

const FinalScore = ({ position, name, score, words }) => {
    return (
        <div className="final-score">
            <span className="final-score--position">{position}</span>
            <span className="final-score--name">{name}</span>
            <span className="final-score--score">Puntaje {score}</span>
            <span className="final-score--words">Palabra(s) {words} </span>
        </div>
    );
};

export default FinalScore;