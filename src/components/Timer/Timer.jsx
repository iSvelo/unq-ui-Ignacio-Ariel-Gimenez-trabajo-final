import { useState, useEffect } from "react";
import "./Timer.css"

const Timer = ({active,onTimeUp, validating}) => {
  const [timeLeft, setTimeLeft] = useState(15);

  useEffect(() => {
    if (!active || timeLeft === 0) return;

    const id = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(id);
  }, [active, timeLeft ]);

  useEffect(() => {
    if (active && timeLeft === 0 && !validating) onTimeUp();
  }, [active, timeLeft, validating, onTimeUp]);

  return(
    <div className="timer">
        <span>
            {timeLeft} s
        </span>
    </div>
  )
};
export default Timer;