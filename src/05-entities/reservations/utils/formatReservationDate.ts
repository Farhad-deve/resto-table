import { getTodayDate, getTomorrowDate } from "@/06-shared/utils";

export const formatReservationDate = (date: string): string => {
  const dateKey = date.slice(0, 10);
  if (dateKey === getTodayDate()) return "Сегодня";
  if (dateKey === getTomorrowDate()) return "Завтра";
  return new Date(dateKey).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
    year: "2-digit",
  });
};
