import React, { useState } from "react";
function OnChangeComp() {
  const choices = [
    "Mid",
    "OP",
    "Side Char",
    "Canon Fodder",
    "Potential Man",
    "Fraud",
    "Aura Farmer",
    "Chopped",
  ];

  const states = ["Alive", "Dead", "Immortal"];
  const [character, setCharacter] = useState("Yuji");

  function handleNameChange(e) {
    setCharacter(e.target.value);
  }

  const [powerScore, setPowerScore] = useState(10);

  function handlePower(e) {
    setPowerScore(e.target.value);
  }

  const [comment, setComment] = useState("");

  function handleComment(e) {
    setComment(e.target.value);
  }
  const [rate, setRate] = useState("");

  function handleRate(e) {
    setRate(e.target.value);
  }

  const [currentState, setState] = useState("");

  function handleState(e) {
    setState(e.target.value);
  }
  return (
    <>
      <h3>Favorite Charcter: {character} </h3>
      <input type="text" value={character} onChange={handleNameChange} />
      <h3>What's their power level?: {powerScore} </h3>
      <input type="number" onChange={handlePower} />
      <h3>Cmment on them: {comment} </h3>
      <textarea onChange={handleComment} placeholder="glaze" />
      <br />
      <h3>Rate your character: {rate}</h3>
      <select value={rate} onChange={handleRate}>
        {choices.map((choice, index) => (
          <option key={index} value={choice}>
            {choice}
          </option>
        ))}
      </select>
      <h3>What's his current state?: {currentState}</h3>
      {states.map((state, i) => (
        <label key={i}>
          <input
            type="radio"
            name="state"
            value={state}
            onChange={handleState}
          />
          {state}
        </label>
      ))}
    </>
  );
}

export default OnChangeComp;
