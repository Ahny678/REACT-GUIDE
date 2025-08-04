import { useEffect, useRef } from "react";

function RefCounter() {
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const inputRef3 = useRef(null);
  //runs at every rerender
  useEffect(() => {
    console.log("THIS COMPONENT IS RERENDERED");
  });

  const handleClick1 = () => {
    inputRef1.current.focus();
    inputRef1.current.style.backgroundColor = "red";
  };

  const handleClick2 = () => {
    inputRef2.current.focus();
    inputRef2.current.style.backgroundColor = "red";
  };

  const handleClick3 = () => {
    inputRef3.current.focus();
    inputRef3.current.style.backgroundColor = "red";

    inputRef1.current.style.backgroundColor = "";
    inputRef2.current.style.backgroundColor = "";
  };
  return (
    <>
      <button onClick={handleClick1}>Touch Me</button>
      <input type="text" ref={inputRef1} />
      <button onClick={handleClick2}>Touch Me</button>
      <input type="text" ref={inputRef2} />
      <button onClick={handleClick3}>Touch Me</button>
      <input type="text" ref={inputRef3} />
    </>
  );
}
export default RefCounter;
