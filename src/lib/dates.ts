import type { YearMonth } from '../types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (value: YearMonth) => {
  const [year, month] = value.split('-').map(Number);
  return { year, month };
};

/** Decimal year at the start of the month: '2026-07' is 2026.5. */
export const startOf = (value: YearMonth) => {
  const { year, month } = parse(value);
  return year + (month - 1) / 12;
};

/** Decimal year at the end of the month: '2026-06' is 2026.5. */
export const endOf = (value: YearMonth) => startOf(value) + 1 / 12;

export const toDecimalYear = (date: Date) => {
  const year = date.getFullYear();
  const yearStart = new Date(year, 0, 1).getTime();
  const nextYearStart = new Date(year + 1, 0, 1).getTime();
  return year + (date.getTime() - yearStart) / (nextYearStart - yearStart);
};

const formatMonth = (value: YearMonth) => {
  const { year, month } = parse(value);
  return `${MONTHS[month - 1]} ${year}`;
};

export const formatRange = (start: YearMonth, end?: YearMonth) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
