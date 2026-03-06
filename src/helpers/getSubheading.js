export const getSubHeading = (numberOfTask) => {
  switch (true) {
    case numberOfTask > 4:
      return `${numberOfTask} zadań`;
    case numberOfTask > 1:
      return `${numberOfTask} zadania`;
    case numberOfTask == 1:
      return `${numberOfTask} zadanie`;
    case numberOfTask == 0:
    default:
      return "Brak zadań";
  }
};
