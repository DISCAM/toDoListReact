import { useState } from "react";
import { Button } from "../Button/Button";
import styles from "./TodoItem.module.css";

export const TodoItem = ({
  id,
  name,
  done,
  order,
  isFirst,
  isLast,
  onDeleteButtonClick,
  moveUp,
  moveDown,
  onDoneButtonClick,
  onEditButtonClick,
}) => {
  const [editView, setEditView] = useState(true);
  const [editName, setEditName] = useState(name);

  return (
    <ul>
      <li className={styles.item}>
        {editView && (
          <div className={styles.moveButton}>
            {!isFirst && (
              <button onClick={() => moveUp(order)} className={styles.button}>
                ⬆️
              </button>
            )}

            {!isLast && (
              <button onClick={() => moveDown(order)} className={styles.button}>
                ⬇️
              </button>
            )}
          </div>
        )}

        {editView && (
          <span className={`${done ? styles.done : styles.name}`}>{name}</span>
        )}
        {!editView && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onEditButtonClick(id, editName);
              setEditView(true);
            }}
            className={styles.form}
          >
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className={styles.input}
            ></input>
            <Button type="submit">Zapisz</Button>
          </form>
        )}

        {/* dfdf */}

        {editView && <Button onClick={() => setEditView(false)}>Edytuj</Button>}

        {!done && editView && (
          <Button onClick={() => onDoneButtonClick(id)}>Zrobione</Button>
        )}
        {editView && (
          <Button onClick={() => onDeleteButtonClick(id)}>Usuń</Button>
        )}
      </li>
    </ul>
  );
};
