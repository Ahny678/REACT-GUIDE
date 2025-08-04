// import styles from "./List.css";
import PropTypes from "prop-types";
function List({ items = [], category = "Miscellenaous" }) {
  const webnovels = items;
  webnovels.sort((a, b) => b.rating - a.rating);
  //   const lowNov = webnovels.filter((nov) => nov.rating < 500);
  const highNov = webnovels.filter((nov) => nov.rating >= 500);

  const listItems = highNov.map((webnovel) => (
    <li key={webnovel.id}>
      {webnovel.name}: &nbsp; {webnovel.rating}
    </li>
  ));
  return (
    <>
      <h3>{category}</h3>
      <ul>{listItems}</ul>
    </>
  );
}

List.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      rating: PropTypes.number,
    })
  ),
  category: PropTypes.string,
};

export default List;

//   webnovels.sort((a, b) => b.name.localeCompare(a.name));
// const listItems = webnovels.map((webnovel) => (
//     <li key={webnovel.id}>
//       {webnovel.name}: &nbsp; {webnovel.rating}
//     </li>
//   ));
