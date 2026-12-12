export const getGivenDate = (date: string): string => {
  return new Date(date).toLocaleDateString("ru-RU", {
    dateStyle: "short"
  });
};