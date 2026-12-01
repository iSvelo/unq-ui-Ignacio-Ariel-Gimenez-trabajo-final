const KEY = "leaderboard"
const MAX_ENTRIES = 10;

export const getScores= () => {
    const scores = localStorage.getItem(KEY)
    return scores? JSON.parse(scores) : []
}

export const saveScore = (entry) => {
    const scores = [...getScores(), entry]
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_ENTRIES);

    localStorage.setItem(KEY, JSON.stringify(scores));
    return scores;
};