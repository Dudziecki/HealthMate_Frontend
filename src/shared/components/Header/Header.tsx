import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export const Header = () => {
  const user = false;

  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <Link to="/" className={styles.logoContainer}>
          <div className={styles.fakelogo}></div>
          <span className={styles.logo}>HealthMate</span>
        </Link>

        <nav>
          {!user ? (
            <ul className={styles.headerMenuList}>
              <li>
                <Link to="auth/register">Register</Link>
              </li>
              <li>
                <Link to="auth/login">Login</Link>
              </li>
            </ul>
          ) : null}
        </nav>
      </div>
    </header>
  );
};
