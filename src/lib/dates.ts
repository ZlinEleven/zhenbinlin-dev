import type { YearMonth } from '../types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parse = (value: YearMonth) => {
  const [year, month] = value.split('-').map(Number);
  return { year, month: MONTHS[month - 1] };
};

/** "Aug 2026 – Present", "May – Aug 2026", or "Jan 2024 – May 2026" */
export const formatRange = (start: YearMonth, end?: YearMonth) => {
  const from = parse(start);
  if (!end) return `${from.month} ${from.year} – Present`;
  const to = parse(end);
  const fromYear = from.year === to.year ? '' : ` ${from.year}`;
  return `${from.month}${fromYear} – ${to.month} ${to.year}`;
};
