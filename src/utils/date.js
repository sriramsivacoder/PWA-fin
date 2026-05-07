function todayISO() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function formatDate(date) {
  if (!date) return "No date";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(date));
}
function toMonthKey(date) {
  const value = date ? new Date(date) : /* @__PURE__ */ new Date();
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}`;
}
function monthLabel(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", { month: "short" }).format(new Date(year, month - 1, 1));
}
function lastMonthKeys(count) {
  const now = /* @__PURE__ */ new Date();
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (count - 1 - index), 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  });
}
export {
  formatDate,
  lastMonthKeys,
  monthLabel,
  toMonthKey,
  todayISO
};
