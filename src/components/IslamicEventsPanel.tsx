"use client";

import React, { useEffect, useState } from 'react';
import { getIslamicEvents, GetIslamicEventsOutput } from '@/ai/flows/islamic-event-assistant-flow';
import { AladhanDate } from '@/lib/aladhan';
import { Moon, Star, Loader2 } from 'lucide-react';

interface IslamicEventsPanelProps {
  date: AladhanDate;
}

export const IslamicEventsPanel: React.FC<IslamicEventsPanelProps> = ({ date }) => {
  const [loading, setLoading] = useState(false);
  const [events, setEvents] = useState<GetIslamicEventsOutput | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      setLoading(true);
      try {
        const result = await getIslamicEvents({
          hijriDay: parseInt(date.hijri.day),
          hijriMonthNumber: date.hijri.month.number,
          hijriYear: parseInt(date.hijri.year),
        });
        setEvents(result);
      } catch (err) {
        console.error("Failed to fetch Islamic events", err);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, [date.hijri.day, date.hijri.month.number, date.hijri.year]);

  return (
    <div className="mt-6 mx-5 pb-10">
      <div className="flex items-center gap-3 mb-4 text-muted-foreground font-headline text-sm before:content-[''] before:flex-1 before:h-[1px] before:bg-gold/20">
        معلومات اليوم
      </div>
      
      {loading ? (
        <div className="flex items-center justify-center py-10 text-gold">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      ) : events?.events.length ? (
        <div className="space-y-4">
          {events.events.map((ev, i) => (
            <div key={i} className="bg-card border border-gold/10 rounded-2xl p-4 flex gap-4 transition-all hover:border-gold/30">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-xl shrink-0">
                {i % 2 === 0 ? <Moon className="w-5 h-5 text-gold" /> : <Star className="w-5 h-5 text-gold" />}
              </div>
              <div className="flex-1">
                <h4 className="font-headline text-lg text-gold-light mb-1">{ev.name}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{ev.description}</p>
                <div className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-gold/10 text-gold mt-3 font-semibold">
                  موسوعة التاريخ الإسلامي
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-sm text-muted-foreground/60 italic">
          لا توجد أحداث تاريخية بارزة مسجلة لهذا اليوم الهجري.
        </div>
      )}
      
      <div className="text-center mt-6 text-[10px] text-muted-foreground/40 space-y-1">
        <div>البيانات من Aladhan API · طريقة الحساب: الهيئة المصرية العامة للمساحة</div>
        <div>الذكاء الاصطناعي يُستخدم لتوليد تفاصيل الأحداث التاريخية</div>
      </div>
    </div>
  );
};
