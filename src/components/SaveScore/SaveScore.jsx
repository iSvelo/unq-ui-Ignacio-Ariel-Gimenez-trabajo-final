import { useState } from "react";
import Button from "../Button/Button";
import { saveScore } from "../../utils/leaderBoard"
import "./saveScore.css"

const SaveScore = ({score, words}) => {
    const [name, setName] = useState("");
    const [saved, setSaved] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (saved) return;

        saveScore({ name: name.trim() || "Anónimo", score, words });
        setSaved(true);
    };

    return (
        <form className="form-saveScore" onSubmit={handleSubmit}>
            <input
                className="form-saveScore--input"
                type="text"
                placeholder="Escribe tu Nickname"
                maxLength={15}
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={saved}
            />
            <Button className="form-saveScore--button" type="submit" disabled={saved}>
                {saved ? "Puntaje guardado" : "Guardar puntaje"}
            </Button>
        </form>
    )

}

export default SaveScore;