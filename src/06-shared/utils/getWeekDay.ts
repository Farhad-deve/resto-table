export const getWeekDay = (date: string): string => {
  return new Date(date).toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "short"
  });
};
