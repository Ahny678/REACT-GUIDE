function Button() {
  const garden = (name) => console.log(`${name}, you successfully seeded!`);
  const handleClickEvent = (e) => (e.target.textContent = "POURING...");
  return (
    <>
      <button onClick={() => garden("Grandpa")}>Plant A Seed</button>
      <button onClick={(e) => handleClickEvent(e)}>Water Flow</button>
    </>
  );
}

export default Button;
