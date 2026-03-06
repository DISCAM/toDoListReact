import styles from "./Cw.module.css";

export const Cw = () => {
  const currentDate = new Date();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();

  const timer = (
    <div>
      {hours.toString().padStart(2, "0")}:{minutes.toString().padStart(2, "0")}
    </div>
  );

  const numberOfDay = currentDate.getDate();

  const days = [
    "Niedziela",
    "Poniedziałek",
    "Wtorek",
    "Środa",
    "Czwartek",
    "Piątek",
    "Sobota",
  ];

  const month = [
    "Styczeń",
    "Luty",
    "Marzec",
    "Kwiecień",
    "Maj",
    "Czerwiec",
    "Lipiec",
    "Sierpień",
    "Wrzesień",
    "Październik",
    "Listopad",
    "Grudzień",
  ];

  const monthName = month[currentDate.getMonth()];

  const day = days[currentDate.getDay()];

  const formattedHours = hours < 10 ? `0${hours}` : hours;
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

  const timer2 = (
    <div>
      {formattedHours}:{formattedMinutes}
    </div>
  );

  const todos = [
    { id: 1, order: 1 },
    { id: 2, order: 1 },
    { id: 3, order: 1 },
  ];

  todos.sort((a, b) => a.order - b.order);

  return (
    <>
      <div className={styles.cwStyle}>
        godzina {timer2}
        {day}, {numberOfDay} {monthName} {currentDate.getFullYear()}, godzina
        {timer}
      </div>
      <div>
        Sortowanie
        {todos.map((x) => (
          <div key={x.id}>
            id: {x.id}, order: {x.order}
          </div>
        ))}
      </div>
    </>
  );
};
