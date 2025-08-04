import { useState } from "react";
import ComponentB from "../ComponentB/ComponentB";
import { UserContext } from "../../contexts/MyContext";

function ComponentA() {
  const [name, setName] = useState("Ahny");
  return (
    <>
      <div className="box">
        <p>ComponentA says {name}</p>
        <UserContext.Provider value={name}>
          <ComponentB />
        </UserContext.Provider>
      </div>
    </>
  );
}
export default ComponentA;
