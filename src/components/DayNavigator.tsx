"use client";

import React, { useEffect, useRef } from 'react';
import { AladhanDayData } from '@/lib/aladhan';
import { toArabicDigits } from '@/lib/date-utils';
import { cn } from '@/lib/utils';

interface DayNavigatorProps {
  days: AladhanDayData[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export const DayNavigator: React.FC<DayNavigatorProps> = ({ days, selectedIndex, onSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const activeElement = containerRef.current.children[selectedIndex] as HTMLElement;
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [selectedIndex]);

  return (
    <div className="py-4">
      <div className="text-center text-xs text-muted-foreground mb-3 font-headline">أيام الشهر الميلادي الحالي</div>
      <div className="overflow-x-auto no-scrollbar pb-2">
        <div ref={containerRef} className="flex gap-2 px-5 min-w-max">
          {days.map((day, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <button
                key={idx}
                onClick={() => onSelect(idx)}
                className={cn(
                  "flex-shrink-0 w-12 h-16 rounded-2xl flex flex-col items-center justify-center border border-gold/10 bg-white/5 transition-all duration-300 transform outline-none",
                  isActive && "bg-gradient-to-br from-gold/20 to-gold/5 border-gold scale-110 shadow-[0_0_15px_rgba(247,212,122,0.2)]"
                )}
              >
                <div className={cn("font-headline text-lg text-muted-foreground leading-none", isActive && "text-gold-light")}>
                  {toArabicDigits(day.date.hijri.day)}
                </div>
                <div className={cn("text-[10px] text-terracotta mt-1", isActive && "text-muted-foreground")}>
                  {toArabicDigits(parseInt(day.date.gregorian.day))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
