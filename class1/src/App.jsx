import Footer from "./Footer.jsx";
import Header from "./Header.jsx";
import Card from "./Card/Card.jsx";
import Button from "./Button.jsx";
import UserGreeting from "./UserGreeting/UserGreeting.jsx";
import Bluelock from "./assets/Bluelock.webp";
import bsd from "./assets/bsd.jpeg";
import mha from "./assets/mha.jpeg";
const lockImage = Bluelock;
const acadImage = mha;
const strayImage = bsd;
function App() {
  return (
    <>
      <Header />
      <UserGreeting isLoggedIn={true} user="Andy" />
      <Card
        image={lockImage}
        title="BlueLock"
        desc="No ball in sight"
        isAiring={true}
      />
      <Card
        image={acadImage}
        title="My Hero Acad"
        desc="Child labor"
        isAiring={true}
      />
      <Card
        image={strayImage}
        title="Bongou Stray Dogs"
        desc="Orphanage Agenda ig"
        isAiring={false}
      />
      <Button />
      <Footer />
    </>
  );
}

export default App;
