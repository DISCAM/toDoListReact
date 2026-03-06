import { useState } from "react";
import { Button } from "../Button/Button";
import styles from "./Form.module.css";

export const Form = ({ onFormSubmit }) => {
  const [inputValue, setInputValue] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onFormSubmit(inputValue);
      }}
      className={styles.form}
    >
      <input
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        type="text"
        className={styles.input}
      />
      <Button disabled={!inputValue.trim()}>Dodaj</Button>
    </form>
  );
};
