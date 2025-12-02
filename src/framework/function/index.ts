import { DateTime } from 'luxon';

export function getCurrentUTCTime(): string {
  return DateTime.utc().toISO();
}

export function getCurrentDateStartOfDay(): Date {
  return DateTime.now().startOf('day').toJSDate();
}

export function getPreviousDayStartOfDay(): Date {
  return DateTime.now().minus({ days: 1 }).startOf('day').toJSDate();
}

export function isSameDay(date1: Date, date2: Date): boolean {
  const dt1 = DateTime.fromJSDate(date1).startOf('day');
  const dt2 = DateTime.fromJSDate(date2).startOf('day');
  return dt1.hasSame(dt2, 'day');
}

export function cleanLLMJsonResponse(response: string): string {
  return response.replace(/```json\s*|```/g, '').trim();
}
