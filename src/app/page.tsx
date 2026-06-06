"use client";

import React, { useEffect, useState } from 'react';
import { Starfield } from '@/components/Starfield';
import { MoonPhase } from '@/components/MoonPhase';
import { PrayerTimes } from '@/components/PrayerTimes';
import { DayNavigator } from '@/components/DayNavigator';
import { IslamicEventsPanel } from '@/components/IslamicEventsPanel';
import { getCalendarData, AladhanDayData } from '@/lib/aladhan';
import { 
  toArabicDigits, 
  AR_MONTHS_HIJRI, 
  AR_GREG_MONTHS, 
  AR_WEEKDAYS, 
  getFormattedDDMMYYYY 
} from '@/lib/date-utils';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [calendarData, setCalendarData] = useState<AladhanDayData[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    async function init() {
      try {
        const now = new Date();
        const data = await getCalendarData(now.getFullYear(), now.getMonth() + 1);
        setCalendarData(data);
        
        const todayDay = now.getDate().toString().padStart(2, '0');
        const idx = data.findIndex(d => d.date.gregorian.day === todayDay);
        setSelectedIndex(idx >= 0 ? idx : 0);
      } catch (err) {
        setError("تعذر جلب البيانات. يرجى التحقق من اتصالك بالإنترنت.");
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-10 relative overflow-hidden">
        <Starfield />
        <div className="z-10 text-center animate-in fade-in duration-1000">
          <div className="text-7xl text-gold mb-8 animate-spin-slow">☽</div>
          <p className="font-headline text-xl text-gold-light animate-pulse">جارٍ المزامنة مع التقويم الهجري…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-10 text-center">
        <Starfield />
        <div className="z-10 bg-card p-8 rounded-3xl border border-gold/20 shadow-2xl">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-gold text-lg mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-gold text-background rounded-full font-bold transition-transform hover:scale-105 active:scale-95"
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  const selectedDay = calendarData[selectedIndex];
  const h = selectedDay.date.hijri;
  const g = selectedDay.date.gregorian;
  const hijriMonthAr = AR_MONTHS_HIJRI[h.month.number - 1];
  
  // Calculate greg weekday
  const gregDate = new Date(`${g.year}-${g.month.number.toString().padStart(2, '0')}-${g.day.toString().padStart(2, '0')}`);
  const weekdayAr = AR_WEEKDAYS[gregDate.getDay()];

  return (
    <main className="relative min-h-screen max-w-[460px] mx-auto bg-background flex flex-col overflow-x-hidden pb-10">
      <Starfield />

      {/* Header */}
      <header className="relative z-10 p-5 flex items-center justify-between">
        <div className="font-headline text-lg text-gold tracking-wider">التقويم الهجري · مصر</div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>القاهرة</span>
          <div className="w-2 h-2 rounded-full bg-teal-vibrant shadow-[0_0_8px_#2ECFAA] animate-pulse-dot" />
        </div>
      </header>

      {/* Bismillah */}
      <div className="relative z-10 text-center py-2 font-headline text-2xl text-gold/80">
        بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </div>

      {/* Scrollable Body */}
      <div className="relative z-10 flex-1 overflow-y-auto no-scrollbar">
        
        {/* Moon Display */}
        <section className="flex flex-col items-center py-6">
          <MoonPhase hijriDay={parseInt(h.day)} />
          <div className="mt-4 font-headline text-2xl text-gold-light">{hijriMonthAr}</div>
          <div className="mt-1 text-sm text-muted-foreground">
            اليوم {toArabicDigits(h.day)} من الشهر
          </div>
        </section>

        {/* Date Card */}
        <section className="mx-5 p-6 bg-gradient-to-br from-gold/10 to-white/5 border border-gold/25 rounded-3xl backdrop-blur-md relative overflow-hidden text-center shadow-xl">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          
          <div className="font-headline text-7xl text-gold-light leading-none font-bold">
            {toArabicDigits(h.day)}
          </div>
          <div className="font-headline text-2xl text-gold mt-2">
            {hijriMonthAr}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {toArabicDigits(h.year)} هـ
          </div>

          <div className="flex items-center gap-3 my-4 text-gold-dim">
            <div className="flex-1 h-[1px] bg-gradient-to-l from-gold-dim to-transparent" />
            <span className="text-sm">✦</span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-gold-dim to-transparent" />
          </div>

          <div className="text-lg text-muted-foreground">
            {toArabicDigits(parseInt(g.day))} {AR_GREG_MONTHS[g.month.number - 1]} {toArabicDigits(g.year)}
          </div>
          <div className="text-xs text-muted-foreground/60 mt-1 uppercase tracking-widest font-headline">
            {weekdayAr}
          </div>
        </section>

        {/* Prayer Times Grid */}
        <PrayerTimes timings={selectedDay.timings} />

        {/* Dial Navigator */}
        <DayNavigator 
          days={calendarData} 
          selectedIndex={selectedIndex} 
          onSelect={setSelectedIndex} 
        />

        {/* AI Events Panel */}
        <IslamicEventsPanel date={selectedDay.date} />

      </div>
    </main>
  );
}
