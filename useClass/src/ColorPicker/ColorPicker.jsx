import React, { useState } from "react";
function ColorPicker() {
  const [color, setColor] = useState("white");

  function handleColor(e) {
    setColor(e.target.value);
  }
  return (
    <>
      <div className="littleBox">
        <h3>Current Color: {color}</h3>
        <div className="colorBox" style={{ backgroundColor: color }}></div>
        <label>
          Pick a color
          <input type="color" onChange={handleColor} />
        </label>
      </div>
    </>
  );
}

export default ColorPicker;
