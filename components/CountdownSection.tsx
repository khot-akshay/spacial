"use client";

import { useEffect, useMemo, useState } from "react";

type CountdownState = {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const MS_IN_SECOND = 1000;
const MS_IN_MINUTE = MS_IN_SECOND * 60;
const MS_IN_HOUR = MS_IN_MINUTE * 60;
const MS_IN_DAY = MS_IN_HOUR * 24;

const getTimeLeft = (target: Date): CountdownState => {
  const now = new Date().getTime();
  const total = target.getTime() - now;

  if (total <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(total / MS_IN_DAY);
  const hours = Math.floor((total % MS_IN_DAY) / MS_IN_HOUR);
  const minutes = Math.floor((total % MS_IN_HOUR) / MS_IN_MINUTE);
  const seconds = Math.floor((total % MS_IN_MINUTE) / MS_IN_SECOND);

  return { total, days, hours, minutes, seconds };
};

export function CountdownSection() {
  const targetDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(0, 0, 0, 0);
    return date;
    // Replace the logic above with the actual anniversary date if needed.
  }, []);

  const [timeLeft, setTimeLeft] = useState<CountdownState>(
    getTimeLeft(targetDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const countdownItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds }
  ];

  return (
    <section id="countdown" className="relative px-6 py-20">
      <div className="glass-card mx-auto max-w-5xl px-6 py-12 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-pink-500">
          Countdown to our day
        </p>
        <h2 className="section-heading mt-4">Just one more sleep</h2>
        <p className="section-subtext mx-auto mt-3">
          Tomorrow we celebrate another chapter of Akshay & Asawari.
        </p>

        {timeLeft.total > 0 ? (
          <div className="mt-10 grid grid-cols-2 gap-4 text-slate-900 sm:grid-cols-4">
            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-lg"
              >
                <div className="text-3xl font-semibold text-pink-500">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="text-sm tracking-wide text-slate-500">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-8 text-xl font-semibold text-pink-500">
            It&apos;s our special day today! ❤️
          </p>
        )}
      </div>
    </section>
  );
}


