import FinalScore from "../FinalScore/FinalScore";

const BoardScores = ({scores}) => {

    return (
        <div>
            {scores.map((entry, index) => (
                <FinalScore 
                    key={index}
                    position={index + 1}
                    name={entry.name}
                    score={entry.score}
                    words={entry.words}
                />
            ))}
        </div>
    )
}

export default BoardScores;