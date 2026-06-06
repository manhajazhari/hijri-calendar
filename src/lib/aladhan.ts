export type AladhanDate = {
  gregorian: {
    date: string;
    day: string;
    month: { number: number; en: string };
    year: string;
  };
  hijri: {
    date: string;
    day: string;
    month: { number: number; en: string; ar: string };
    year: string;
  };
};

export type AladhanTimings = {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Sunset: string;
  Maghrib: string;
  Isha: string;
  Imsak: string;
  Midnight: string;
};

export type AladhanDayData = {
  timings: AladhanTimings;
  date: AladhanDate;
};

export async function getCalendarData(year: number, month: number): Promise<AladhanDayData[]> {
  const url = `https://api.aladhan.com/v1/calendarByCity/${year}/${month}?city=Cairo&country=Egypt&method=5&calendarMethod=HJCoSA`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch calendar data');
  const json = await response.json();
  return json.data;
}

export async function getTodayTimings(dateStr: string): Promise<AladhanDayData> {
  const url = `https://api.aladhan.com/v1/timingsByCity/${dateStr}?city=Cairo&country=Egypt&method=5&calendarMethod=HJCoSA`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch today timings');
  const json = await response.json();
  return json.data;
}
