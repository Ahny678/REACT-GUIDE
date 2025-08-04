function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <p>&copy;{year} AnimeHub</p>
    </footer>
  );
}

export default Footer;
