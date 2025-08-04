import { useState } from "react";

function EffectComponent() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount((c) => c + 1);
  };
  return (
    <>
      <p>{count}</p>
      <button onClick={increment}>Touch me</button>
    </>
  );
}
export default EffectComponent;
