import { useState } from "react";

function UpdaterObject() {
  const [novel, setNovel] = useState({
    name: "TGCF",
    author: "MXTX",
    consumedAt: 2022,
  });

  const handleAuthorChange = (e) => {
    setNovel((n) => ({ ...n, author: e.target.value }));
  };
  const handleNameChange = (e) => {
    setNovel((n) => ({ ...n, name: e.target.value }));
  };
  const handleYearChange = (e) => {
    setNovel((n) => ({ ...n, consumedAt: e.target.value }));
  };
  return (
    <>
      <div>
        <p>
          Your top novel is: {novel.name} by {novel.author}. You read this in{" "}
          {novel.consumedAt}
        </p>
        <label>Enter novel deets</label>
        <input type="text" value={novel.name} onChange={handleNameChange} />
        <br />
        <input type="text" value={novel.author} onChange={handleAuthorChange} />
        <br />
        <input
          type="number"
          value={novel.consumedAt}
          onChange={handleYearChange}
        />
      </div>
    </>
  );
}
export default UpdaterObject;
