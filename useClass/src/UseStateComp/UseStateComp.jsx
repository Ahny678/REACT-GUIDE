import React, { useState } from "react";

function UseStateComp() {
  const [name, setName] = useState("AOT");
  const [inputValue, setInputValue] = useState("");
  const updateName = () => {
    setName(inputValue);
  };
  const [completed, setCompleted] = useState(true);
  const toggleCompleted = () => {
    setCompleted(!completed);
  };
  const [rate, setRate] = useState(0);
  const updateRate = () => {
    setRate((r) => r + 1);
  };
  return (
    <>
      <div>
        <p>Best Anime: {name}</p>
        <input
          type="text"
          placeholder="Enter anime name"
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={updateName}>Update Me ig</button>

        <p>Finished it?: {completed ? "YES" : "NO"}</p>
        <button onClick={toggleCompleted}>Toggle answer</button>
        <br />
        <button onClick={updateRate}>Opinion changed? then update</button>
        <p>opinion change: {rate} times</p>
      </div>
    </>
  );
}
export default UseStateComp;
