import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1>Breweries</h1>
        <p>A breweries list by Open Brewery DB</p>
      </div>
    </header>
  );
};

export default Header;
