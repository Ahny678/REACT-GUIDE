import { useState } from "react";

function UpdateArray() {
  const [toons, setToons] = useState([
    "Shera",
    "Harley Quinn",
    "Hazbin Hotel",
    "The Owl House",
  ]);

  const addToon = () => {
    const newToon = document.getElementById("toonId").value;
    document.getElementById("toonId").value = "";
    setToons((t) => [...t, newToon]);
  };
  const removeToon = (index) => {
    const newToon = toons.filter((_, i) => i !== index);
    setToons(newToon);
  };
  return (
    <>
      <div>
        <h3>Go to Cartoons, click a toon to remove</h3>
        <ul>
          {toons.map((toon, index) => (
            <li key={index} onClick={() => removeToon(index)}>
              {toon}
            </li>
          ))}
        </ul>

        <label>Add new toon</label>
        <input type="text" id="toonId" placeholder="Legend of Korra" />
        <button onClick={addToon}>Add Toon</button>
      </div>
    </>
  );
}
export default UpdateArray;
