import { useContext } from "react";
import { UserContext } from "../../contexts/MyContext";

function ComponentC() {
  const name = useContext(UserContext);
  return (
    <>
      <div className="box">
        <p>ComponentC says again {name}</p>
      </div>
    </>
  );
}
export default ComponentC;
