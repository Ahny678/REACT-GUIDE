import styles from "./UserGreeting.module.css";
import PropTypes from "prop-types";
function UserGreeting({ user = "rando", isLoggedIn = false }) {
  const welcomeMessage = (
    <h3 className={styles.welcomeMessage}>Greetings, {user}</h3>
  );
  const loginPrompt = <h3 className={styles.loginPrompt}>Login, {user}</h3>;
  return isLoggedIn ? welcomeMessage : loginPrompt;
}

UserGreeting.proptypes = {
  user: PropTypes.string,
  isLoggedIn: PropTypes.bool,
};

export default UserGreeting;
//<>{isLoggedIn && <p>Greetings, {defUser} </p>}</>
//   if (isLoggedIn) {
//     return <p>Greetings, {user}</p>;
//   } else {
//     return <p>Login, {user}</p>;
//   }
