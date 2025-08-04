import { useEffect, useState } from "react";

function SizeComponent() {
  const [height, setHeight] = useState(window.innerHeight);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    console.log("RESIZE EVENT ADDED");

    return () => {
      window.removeEventListener("resize", handleResize);
      console.log("RESIZE EVENT REMOVED");
    };
  }, []); //only when the compoenent mounts

  //CHANGE title when height changes
  useEffect(() => {
    document.title = `Doc height: ${height}`;
  }, [height]);

  function handleResize() {
    setHeight(window.innerHeight);
    setWidth(window.innerWidth);
  }
  return (
    <>
      <h4>Window Height: {height}px</h4>
      <h4>Window Width: {width}px</h4>
    </>
  );
}
export default SizeComponent;
