"use client";

import React, { useState, useEffect } from 'react';
import { AladhanTimings } from '@/lib/aladhan';
import { formatTime12 } from '@/lib/date-utils';
import { cn } from '@/lib/utils';

interface PrayerTimesProps {
  timings: AladhanTimings;
}

const PRAYER_NAMES = [
  { key: "Fajr", ar: "الفجر" },
  { key: "Sunrise", ar: "الشروق" },
  { key: "Dhuhr", ar: "الظهر" },
  { key: "Asr", ar: "العصر" },
  { key: "Maghrib", ar: "المغرب" },
  { key: "Isha", ar: "العشاء" },
] as const;

type PrayerInfo = typeof PRAYER_NAMES[number];

export const PrayerTimes: React.FC<PrayerTimesProps> = ({ timings }) => {
  const [nextPrayer, setNextPrayer] = useState<PrayerInfo | null>(null);

  useEffect(() => {
    const calculateNextPrayer = () => {
      const now = new Date();
      const currentMins = now.getHours() * 60 + now.getMinutes();
      
      let found: PrayerInfo | null = null;
      for (const p of PRAYER_NAMES) {
        if (p.key === 'Sunrise') continue;
        const timeStr = timings[p.key as keyof AladhanTimings];
        if (!timeStr) continue;
        const [h, m] = timeStr.split(':').map(Number);
        if (h * 60 + m > currentMins) {
          found = p;
          break;
        }
      }
      setNextPrayer(found || PRAYER_NAMES[0]);
    };

    calculateNextPrayer();
    
    // Refresh every minute to keep "next prayer" accurate
    const interval = setInterval(calculateNextPrayer, 60000);
    return () => clearInterval(interval);
  }, [timings]);

  return (
    <div className="mt-4 mx-5 p-4 bg-card border border-gold/15 rounded-3xl shadow-lg">
      <h3 className="font-headline text-lg text-gold text-center mb-4">مواقيت الصلاة — القاهرة</h3>
      <div className="grid grid-cols-3 gap-2">
        {PRAYER_NAMES.map((p) => {
          const isActive = nextPrayer?.key === p.key;
          return (
            <div 
              key={p.key}
              className={cn(
                "text-center py-2.5 px-1 rounded-xl border border-gold/10 bg-white/5 transition-all duration-300",
                isActive && "bg-gold/10 border-gold shadow-[0_0_15px_rgba(247,212,122,0.2)]"
              )}
            >
              <div className={cn("font-headline text-sm text-muted-foreground mb-1", isActive && "text-gold")}>
                {p.ar}
              </div>
              <div className={cn("text-sm font-semibold text-foreground rtl", isActive && "text-gold-light shadow-gold/20")}>
                {formatTime12(timings[p.key as keyof AladhanTimings])}
              </div>
            </div>
          );
        })}
      </div>
      {nextPrayer && (
        <div className="text-center mt-3 text-xs text-muted-foreground">
          الصلاة القادمة: <span className="text-gold font-bold">{nextPrayer.ar}</span> في <span className="text-gold font-bold">{formatTime12(timings[nextPrayer.key as keyof AladhanTimings])}</span>
        </div>
      )}
    </div>
  );
};
