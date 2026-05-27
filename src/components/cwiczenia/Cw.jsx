import styles from "./Cw.module.css";
import { useState } from "react";

export const Cw = ({ items }) => {
  const currentDate = new Date();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();
  const seconds = currentDate.getSeconds();
  const milliseconds = currentDate.getMilliseconds();

  const [showCw, setShowCw] = useState(false);

  const showTest = () => {
    setShowCw((prev) => !prev);
  };

  const timer = (
    <div style={{ textAlign: "center", fontSize: "45px" }}>
      <br />
      <br />
      {hours.toString().padStart(2, "0")}:{minutes.toString().padStart(2, "0")}:
      {seconds.toString().padStart(2, "0")}:{milliseconds.toString()}
      <br />
      <br />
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

  return (
    <>
      <button
        onClick={showTest}
        style={{ backgroundColor: "Transparent", padding: "5px" }}
      >
        {showCw ? "Ukryj" : "Pokaż"}
      </button>
      {showCw && (
        <div>
          <div className={styles.cwStyle}>
            godzina {timer2}
            {day}, {numberOfDay} {monthName} {currentDate.getFullYear()},
          </div>
          <div style={{ marginTop: "-40px" }}>{timer}</div>
          <div>
            <ul>
              {[...items]
                .sort((a, b) => a.localeCompare(b))
                .map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};
