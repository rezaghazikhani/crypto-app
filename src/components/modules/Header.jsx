// src/components/modules/Header.jsx
import styles from "./Header.module.css";

function Header({ darkMode = false }) {
  return (
    <div
      className={`${styles.header} ${darkMode ? styles.dark : styles.light}`}
    >
      <div className={styles.headerContent}>
        <div className={styles.logoSection}>
          <div className={styles.logoIcon}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div>
            <h1 className={styles.title}>RGK code</h1>
            <p className={styles.subtitle}>
              تمامی این پروژه با ReactJS می باشد
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
