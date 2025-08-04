//useEffect(function) ->only when it re renders
//useEffect(function, []) ->only when it is mounted
//useEffect(function, [val]) ->only when mounted n val changes
import { useEffect, useState } from "react";

function CounterComponent() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("red");
  useEffect(() => {
    document.title = `Count -> ${count}: ${color}`;
  }, [count]);
  const increment = () => {
    setCount((c) => c + 1);
  };

  const changeColor = () => {
    setColor((c) => (c === "red" ? "green" : "red"));
  };
  return (
    <>
      <div style={{ backgroundColor: color }}>
        <p>{count}</p>
        <button onClick={increment}>Touch me</button>
        <button onClick={changeColor}>Stab me</button>
      </div>
    </>
  );
}
export default CounterComponent;
