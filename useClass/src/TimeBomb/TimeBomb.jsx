//once the page renders, starts counting down. initial time is 10min
//can stop the bomb and reset it to original time as well as change countdown time

import { useEffect, useState } from "react";

function TimeBomb() {
  const [secondsLeft, setTime] = useState(600);
  const [initialTime, setInitialTime] = useState(600);
  const [isFrozen, setFreeze] = useState(false);
  const [countRate, setCountRate] = useState(1000);

  useEffect(() => {
    if (secondsLeft === 0) return;
    if (isFrozen) return;
    const interval = setInterval(() => {
      setTime((s) => s - 1);
    }, countRate);

    return () => clearInterval(interval);
  }, [secondsLeft, isFrozen, countRate]);

  function changeTime(e) {
    const newTime = e.target.value * 60;
    setTime(newTime);
    setInitialTime(newTime);
  }

  function increase() {
    setCountRate((r) => Math.max(100, r - 200));
  }

  function slowDown() {
    setCountRate((r) => r + 200);
  }

  function toggleFreeze() {
    setFreeze(!isFrozen);
  }

  function reset() {
    setTime(initialTime);
  }
  // Format seconds into MM:SS
  const formatTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };
  return (
    <>
      <h3>💣 THE BOMB IS TICKING! TIME LEFT: {formatTime(secondsLeft)}</h3>
      <div>
        <button onClick={toggleFreeze}>{isFrozen ? "Resume" : "Pause"}</button>
        <button onClick={increase}>⏩ Speed Up</button>
        <button onClick={slowDown}>🐢 Slow Down</button>
        <button onClick={reset}>🔄 Reset</button>
      </div>
      <br />
      <label>
        ⏱ Set countdown time (minutes):{" "}
        <input type="number" onChange={changeTime} />
      </label>
    </>
  );
}
export default TimeBomb;
