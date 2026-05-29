import { EthDateTime } from "ethiopian-calendar-date-converter";

export const ETHIOPIAN_MONTHS = [
  "መስከረም",
  "ጥቅምት",
  "ህዳር",
  "ታህሳስ",
  "ጥር",
  "የካቲት",
  "መጋቢት",
  "ሚያዝያ",
  "ግንቦት",
  "ሰኔ",
  "ሀምሌ",
  "ነሐሴ",
  "ጳጉሜ",
];

export const WEEK_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function getDaysInMonth(year, month) {
  if (month === 13) {
    const isLeapYear = year % 4 === 3;
    return isLeapYear ? 6 : 5;
  }

  return 30;
}

export function getCurrentEthDate() {
  const today = EthDateTime.now();

  return {
    year: today.year,
    month: today.month,
    day: today.day,
  };
}

export function generateMonthDays(year, month) {
  const totalDays =
    getDaysInMonth(year, month);

  const days = [];

  for (
    let date = 1;
    date <= totalDays;
    date++
  ) {
    const ethDate =
      new EthDateTime(
        year,
        month,
        date
      );

    const gregorianDate =
      ethDate.toEuropeanDate();

    const weekday =
      WEEK_DAYS[
        gregorianDate.getDay()
      ];

    days.push({
      dayName: weekday,
      date,
      expenses: [],
    });
  }

  return days;
}