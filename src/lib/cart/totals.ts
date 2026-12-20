export const subtotalDZD = (cart: { lines: { lineTotalDZD: number }[] }) =>
  cart.lines.reduce((sum, line) => sum + line.lineTotalDZD, 0);
