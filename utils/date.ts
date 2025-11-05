export const getTodayLocatorName = (): string => {
  const today = new Date();

  const formatted = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(today);

  return formatted;
};

export const getNextMonthOn15 = () => {
  const nextMonthDate = new Date();
  console.log("today's date", nextMonthDate);
  nextMonthDate.setDate(15);
  nextMonthDate.setMonth(nextMonthDate.getMonth() + 1);

  console.log("nextMonthDate", nextMonthDate);

  const formatted = new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  }).format(nextMonthDate);

  console.log("formatted", formatted);

  return formatted.replace(/^\d+年/, "");
};
