function formatCurrency(value, options) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: options?.compact ? 0 : 2,
    notation: options?.compact ? "compact" : "standard"
  }).format(Number.isFinite(value) ? value : 0);
}
function toAmount(value) {
  const amount = Number(value);
  return Number.isFinite(amount) ? amount : 0;
}
export {
  formatCurrency,
  toAmount
};
