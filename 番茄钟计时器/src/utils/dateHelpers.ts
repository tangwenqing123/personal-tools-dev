export function getTodayKey(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

export function getWeekKey(): string {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay() + (now.getDay() === 0 ? -6 : 1));
  return startOfWeek.toISOString().split('T')[0];
}

export function isSameDay(dateStr1: string, dateStr2: string): boolean {
  return dateStr1 === dateStr2;
}

export function isSameWeek(dateStr1: string, dateStr2: string): boolean {
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);
  
  const startOfWeek1 = new Date(date1);
  startOfWeek1.setDate(date1.getDate() - date1.getDay() + (date1.getDay() === 0 ? -6 : 1));
  
  const startOfWeek2 = new Date(date2);
  startOfWeek2.setDate(date2.getDate() - date2.getDay() + (date2.getDay() === 0 ? -6 : 1));
  
  return startOfWeek1.toDateString() === startOfWeek2.toDateString();
}
