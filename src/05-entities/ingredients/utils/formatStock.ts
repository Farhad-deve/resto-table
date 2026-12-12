export const formatStock = (stock: string) => {
    const numberValue = Number(stock);
    if (!Number.isFinite(numberValue)) return stock;
    return numberValue.toLocaleString("ru-RU", { maximumFractionDigits: 3 });
};