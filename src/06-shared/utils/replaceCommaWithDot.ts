export const replaceCommaWithDot = (value: string): string | undefined => {
  const trimmedValue = value.trim();
  if (!trimmedValue) return undefined;
  const replacedValue = trimmedValue.replace(",", ".");
  return replacedValue;
};
