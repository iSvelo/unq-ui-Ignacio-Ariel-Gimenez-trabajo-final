import { useState } from "react";
import Button from "../Button/Button";
import { saveScore } from "../../utils/leaderBoard"
import "./saveScore.css"

const SaveScore = ({score, words, alreadySaved = false, onSaved }) => {
    const [name, setName] = useState("");
    const [saved, setSaved] = useState(alreadySaved);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (saved) return;

        saveScore({ name: name.trim() || "Anónimo", score, words });
        setSaved(true);
        onSaved();
    };

    return (
        <form className="form-saveScore" onSubmit={handleSubmit}>
            <input
                className="form-saveScore--input"
                type="text"
                placeholder="Nickname o Anónimo"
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