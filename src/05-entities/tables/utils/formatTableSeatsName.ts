export const formatTableSeatsName = (seats: number): string => {
  const lastDigit = Math.floor(seats) % 10;
  const lastTwoDigits = Math.floor(seats) % 100;
  if (lastDigit === 1 && lastTwoDigits !== 11) return "место";
  if (
    lastDigit >= 2 &&
    lastDigit <= 4 &&
    !(lastTwoDigits >= 12 && lastTwoDigits <= 14)
  )
    return "места";

  return "мест";
};
