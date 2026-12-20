const dzd = new Intl.NumberFormat("fr-DZ", {
  style: "currency",
  currency: "DZD",
  maximumFractionDigits: 0,
});

export const formatDZD = (amount: number): string => dzd.format(amount);
