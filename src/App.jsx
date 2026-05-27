import { useState } from "react";
import styles from "./App.module.css";
import { Form } from "./components/Form/Form";
import { TodoItem } from "./components/ToDoItem/ToDoItem";
import { getSubHeading } from "./helpers/getSubheading";
import { Cw } from "./components/cwiczenia/Cw";

function App() {
  const [isFormShown, setIsFormShown] = useState(false);
  const [todos, setTodos] = useState([
    { name: "zadanie 1 const", done: false, order: 1, id: 0 },
    { name: "zadanie 2 const", done: false, order: 2, id: 1 },
    { name: "zadanie 3 const", done: false, order: 3, id: 2 },
  ]);

  const cwiczenia = [
    "cwiczenie 1",
    "cwiczenie 2",
    "cwiczenie 3",
    "aaaa",
    "bbbb",
    "zzzz",
  ];

  const addItem = (newTodoName) => {
    setTodos((prev) => {
      const nextId =
        prev.length === 0 ? 0 : Math.max(...prev.map((t) => t.id)) + 1;

      const nextOrder =
        prev.length === 0 ? 0 : Math.max(...prev.map((t) => t.order)) + 1;

      return [
        ...prev,
        {
          name: newTodoName,
          done: false,
          id: nextId,
          order: nextOrder,
        },
      ];
    });

    setIsFormShown(false);
  };

  const editItem = (id, newName) => {
    //alert(`Wywołane id to ${id} name ${newName} `);
    setTodos((prev) =>
      prev.map((x) => (x.id === id ? { ...x, name: newName } : x)),
    );
  };

  const deleteItem = (id) => {
    setTodos((prev) => prev.filter((todoDel) => todoDel.id !== id));
  };

  const doneItem = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todoDone) => {
        if (todoDone.id !== id) {
          return todoDone;
        }
        return {
          ...todoDone,
          done: true,
        };
      }),
    );
  };

  const moveUpHandler = (order) => {
    setTodos((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((t) => t.order === order);
      if (idx <= 0) return prev;

      const current = sorted[idx];
      const above = sorted[idx - 1];

      return prev.map((t) => {
        if (t.id === current.id) return { ...t, order: above.order };
        if (t.id === above.id) return { ...t, order: current.order };
        return t;
      });
    });
  };

  const moveDownHandler = (order) => {
    setTodos((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((t) => t.order === order);
      if (idx === -1 || idx >= sorted.length - 1) return prev;

      const current = sorted[idx];
      const below = sorted[idx + 1];

      return prev.map((t) => {
        if (t.id === current.id) return { ...t, order: below.order };
        if (t.id === below.id) return { ...t, order: current.order };
        return t;
      });
    });
  };

  const sortedTodos = [...todos].sort((a, b) => a.order - b.order);

  return (
    <>
      <div className={styles.container}>
        <Cw items={cwiczenia} />
        <header className={styles.header}>
          <div style={{ marginTop: "20px" }}>
            <h1>Do zrobienia</h1>
            <h2>{getSubHeading(todos.length)}</h2>
          </div>
          {!isFormShown && (
            <button
              onClick={() => setIsFormShown(true)}
              className={styles.button}
            >
              +
            </button>
          )}
        </header>
        <div></div>
        {isFormShown && <Form onFormSubmit={addItem} />}

        {sortedTodos.map((todo, index) => (
          <TodoItem
            id={todo.id}
            order={todo.order}
            key={todo.id}
            name={todo.name}
            done={todo.done}
            isFirst={index === 0}
            isLast={index === sortedTodos.length - 1}
            onDeleteButtonClick={deleteItem}
            onDoneButtonClick={doneItem}
            onEditButtonClick={editItem}
            moveDown={moveDownHandler}
            moveUp={moveUpHandler}
          />
        ))}
      </div>
    </>
  );
}

export default App;
