import dayjs from "dayjs";

export const getMonthDays = (month = dayjs().month(), year = dayjs().year()) => {
  const firstDay = dayjs(new Date(year, month, 1)).day();
  const daysInMonth = dayjs(new Date(year, month + 1, 0)).date();
  const prevMonthDays = firstDay;
  const totalCells = Math.ceil((prevMonthDays + daysInMonth) / 7) * 7;
  const days = [];

  for (let i = 0; i < totalCells; i++) {
    const day = dayjs(new Date(year, month, i - prevMonthDays + 1));
    days.push(day);
  }

  return days;
};
