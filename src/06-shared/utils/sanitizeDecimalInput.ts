export const sanitizeDecimalInput = (value: string): string | null => {
  const sanitized = value.replaceAll(",", ".");
  if (sanitized === "") return "";
  return /^\d+(\.\d*)?$/.test(sanitized) ? sanitized : null;
};
