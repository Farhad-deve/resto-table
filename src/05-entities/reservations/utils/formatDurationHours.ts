export const formatDurationHours = (duration_hours: string): string => {
  const hours = Number(duration_hours);
  const lastDigit = Math.floor(hours)% 10;
  const lastTwoDigits = Math.floor(hours) % 100;
  const durationWithComma = hours.toLocaleString("ru-RU");
  if (lastDigit === 1 && lastTwoDigits !== 11)
    return `${durationWithComma} час`;
  if (
    lastDigit >= 2 &&
    lastDigit <= 4 &&
    !(lastTwoDigits >= 12 && lastTwoDigits <= 14)
  )
    return `${durationWithComma} часа`;

  return `${durationWithComma} часов`;
};
