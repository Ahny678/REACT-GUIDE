import { useState } from "react";

function UpdateArrObj() {
  const [character, setChar] = useState([
    { name: "Quanxi", show: "Chainsaw Man", desc: "Halloween!" },
  ]);
  const [name, setName] = useState();
  const [show, setShow] = useState();
  const [desc, setDesc] = useState();

  const handleAddChar = () => {
    const newChar = { name: name, show: show, desc: desc };
    setChar((c) => [...c, newChar]);
  };

  const handleRemoveChar = (i) => {
    const newChars = character.filter((_, index) => index != i);
    setChar(newChars);
  };

  const handleName = (e) => {
    setName(e.target.value);
  };
  const handleShow = (e) => {
    setShow(e.target.value);
  };
  const handleDesc = (e) => {
    setDesc(e.target.value);
  };
  return (
    <>
      <h3>Set you favorite characters!</h3>
      <div>
        <ul>
          {character.map((c, i) => (
            <li key={i} onClick={() => handleRemoveChar(i)}>
              {c.name} from {c.show}. {c.desc}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4>Add more of your fav chars</h4>
        <label>Character Name: </label>
        <input type="text" value={name} onChange={handleName} />
        <br />
        <label>From what show?: </label>
        <input type="text" value={show} onChange={handleShow} />
        <br />
        <label>Give a One liner about them: </label>
        <input type="textarea" value={desc} onChange={handleDesc} />
        <br />
        <button onClick={handleAddChar}>Add new char</button>
      </div>
    </>
  );
}
export default UpdateArrObj;
