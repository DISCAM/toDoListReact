import styles from "./Button.module.css";

export const Button = ({ children, onClick, disabled, type }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={styles.button}
    >
      {children}
    </button>
  );
};
