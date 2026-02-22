"use client";

import { Clock } from "lucide-react";
import { siteConfig } from "@/config";

const DAY_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function getTodayDayName(): string {
  const today = new Date().toLocaleDateString("en-AU", { weekday: "long" });
  return today;
}

export function BusinessHours() {
  const today = getTodayDayName();

  return (
    <section className="w-full max-w-md mx-auto lg:max-w-sm">
      <h2 className="font-display text-2xl font-semibold flex items-center gap-2 mb-4" style={{ color: "var(--color-primary)" }}>
        <Clock className="h-6 w-6" style={{ color: "var(--color-accent)" }} />
        Opening hours
      </h2>
      <div className="overflow-hidden rounded-xl border border-stone-200 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr
              className="border-b border-stone-200"
              style={{ backgroundColor: "var(--color-primary)", color: "white" }}
            >
              <th className="px-4 py-3 font-semibold">Day</th>
              <th className="px-4 py-3 font-semibold text-right">Hours</th>
            </tr>
          </thead>
          <tbody>
            {DAY_ORDER.map((dayName) => {
              const entry = siteConfig.openingHours.find(
                (e) => e.day.toLowerCase() === dayName.toLowerCase()
              );
              const hours = entry?.hours ?? "—";
              const isToday = dayName === today;
              return (
                <tr
                  key={dayName}
                  className={`border-b border-stone-100 last:border-0 transition-colors duration-200 ${
                    isToday
                      ? "bg-amber-50/80 font-medium"
                      : "bg-white hover:bg-stone-50/80"
                  }`}
                  style={isToday ? { borderLeft: "3px solid var(--color-accent)" } : undefined}
                >
                  <td className="px-4 py-3">
                    <span className={isToday ? "text-[var(--color-primary)]" : "text-stone-700"}>
                      {dayName}
                      {isToday && (
                        <span className="ml-1.5 text-xs font-normal text-stone-500">(today)</span>
                      )}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-stone-600">{hours}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
