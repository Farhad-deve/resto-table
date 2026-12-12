export const getGivenTime = (time: string): string => {
  return new Date(time).toLocaleTimeString("en-GB", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
};