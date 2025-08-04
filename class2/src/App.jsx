import "./App.css";
import Button from "./Button/Button";
import List from "./List";

function App() {
  const webnovels = [
    { id: 1, name: "ORV", rating: 13 },
    { id: 2, name: "Rverend Insanity", rating: 130 },
    { id: 3, name: "Shadow Slave", rating: 20 },
    { id: 4, name: "Solo Leveling", rating: 230 },
    { id: 5, name: "The Greatest Estate Dev", rating: 2000 },
    { id: 6, name: "TGCF", rating: 500 },
  ];

  const manga = [
    { id: 1, name: "CSM", rating: 1300 },
    { id: 2, name: "Saka Days", rating: 1000 },
    { id: 3, name: "The Summer HIkaru Died", rating: 20 },
    { id: 4, name: "TGIWIIWAGAA", rating: 2300 },
    { id: 5, name: "It doesnt have to be", rating: 100 },
    { id: 6, name: "Central City", rating: 500 },
  ];

  const webtoon = [];
  return (
    <>
      {webnovels.length > 0 ? (
        <List items={webnovels} category="Novels" />
      ) : null}
      {manga.length > 0 && <List category="Manga" />}
      {webtoon.length > 0 && <List items={webtoon} category="Toon" />}
      <Button />
    </>
  );
}

export default App;
