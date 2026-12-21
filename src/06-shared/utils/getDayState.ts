export const getDayState = (): string => {
  const dayState =
    new Date().getHours() < 5
      ? "Доброй ночи"
      : new Date().getHours() < 10
        ? "Доброе утро"
        : new Date().getHours() >= 18
          ? "Добрый вечер"
          : "Добрый день";
  return dayState;
};
