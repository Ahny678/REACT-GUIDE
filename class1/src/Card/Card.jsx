import styles from "./Card.module.css";
import PropTypes from "prop-types";

// var props =
function Card({
  image,
  title = "Default Title",
  desc = "Default description",
  isAiring = false,
}) {
  return (
    <div className={styles.card}>
      <img src={image} alt="Ball" />
      <h2 className={styles.cardTitle}>{title}</h2>
      <p className={styles.cardDesc}>{desc}</p>
      {isAiring && <p>Out Now!</p>}
    </div>
  );
}

Card.propTypes = {
  image: PropTypes.string,
  title: PropTypes.string,
  desc: PropTypes.string,
  isAiring: PropTypes.bool,
};

export default Card;
