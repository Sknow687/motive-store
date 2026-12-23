/**
 * Picks a hero accent label from the calendar date — text only, no snow,
 * confetti, or other weather effects. The exact day ranges are a judgment
 * call beyond the one you gave (Christmas); adjust freely.
 */
export interface SeasonalAccent {
  label: string;
  accentColor: string;
}

const inRange = (date: Date, startMonth: number, startDay: number, endMonth: number, endDay: number) => {
  const y = date.getFullYear();
  const start = new Date(y, startMonth, startDay);
  let end = new Date(y, endMonth, endDay);
  if (end < start) end = new Date(y + 1, endMonth, endDay); // wraps new year
  return date >= start && date <= end;
};

export function getSeasonalAccent(date: Date = new Date()): SeasonalAccent | null {
  if (inRange(date, 10, 20, 10, 28)) return { label: "Black Friday Picks", accentColor: "#C8102E" };
  if (inRange(date, 10, 29, 11, 26)) return { label: "Holiday Edit", accentColor: "#C8102E" };
  if (inRange(date, 11, 27, 0, 7)) return { label: "New Year, New Rotation", accentColor: "#F4F4F5" };
  if (inRange(date, 5, 1, 7, 31)) return { label: "Summer Edit", accentColor: "#F4F4F5" };
  return null;
}
