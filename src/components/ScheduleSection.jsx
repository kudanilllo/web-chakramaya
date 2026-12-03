import { useState } from 'react';
import { Calendar, Clock, MapPin, User } from 'lucide-react';
import { schedules } from '../data/chakramayaData';

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

function getTodayLabel() {
  const dayIndex = new Date().getDay();
  return dayIndex >= 1 && dayIndex <= 5 ? DAYS[dayIndex - 1] : null;
}

export default function ScheduleSection() {
  const todayLabel = getTodayLabel();
  const [activeDay, setActiveDay] = useState(todayLabel ?? 'Senin');
  const dayCourses = schedules[activeDay] ?? [];

  return (
    <section id="jadwal" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-chakramaya-blue">
              JADWAL PERKULIAHAN
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-chakramaya-navy sm:text-3xl">
              Agenda Mingguan Informatika A
            </h2>
          </div>

          {todayLabel && (
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-chakramaya-blue">
              <Calendar className="h-3.5 w-3.5" />
              Hari Ini: {todayLabel}
            </div>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Hari perkuliahan"
          className="mt-8 flex overflow-x-auto border-b border-slate-200"
        >
          {DAYS.map((day) => {
            const isActive = activeDay === day;
            const isToday = todayLabel === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDay(day)}
                className={`relative flex shrink-0 items-center gap-2 border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-chakramaya-blue text-chakramaya-navy'
                    : 'border-transparent text-slate-500 hover:text-chakramaya-blue'
                }`}
              >
                {day}
                {isToday && (
                  <span className="rounded bg-chakramaya-cyan/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-chakramaya-blue">
                    Hari Ini
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {dayCourses.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Tidak ada jadwal perkuliahan pada hari {activeDay}.
            </div>
          ) : (
            <>
              <table className="hidden w-full border-collapse text-left md:table">
                <thead>
                  <tr className="border-b border-slate-200 bg-chakramaya-surface text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-3.5">Jam Kuliah</th>
                    <th className="px-6 py-3.5">Mata Kuliah</th>
                    <th className="px-6 py-3.5">Ruang / Lab</th>
                    <th className="px-6 py-3.5">Dosen Pengampu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {dayCourses.map((item) => (
                    <tr key={item.id} className="hover:bg-chakramaya-surface/60">
                      <td className="whitespace-nowrap px-6 py-4 font-semibold text-chakramaya-navy">
                        <span className="inline-flex items-center gap-2">
                          <Clock className="h-4 w-4 text-chakramaya-blue" />
                          {item.time}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="mr-2 rounded border border-slate-200 bg-chakramaya-surface px-2 py-0.5 text-xs font-bold text-chakramaya-blue">
                          {item.code}
                        </span>
                        <span className="font-semibold text-chakramaya-ink">{item.course}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-slate-400" />
                          {item.room}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="h-4 w-4 text-slate-400" />
                          {item.lecturer}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="divide-y divide-slate-200 md:hidden">
                {dayCourses.map((item) => (
                  <div key={item.id} className="space-y-2 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-chakramaya-blue">
                        <Clock className="h-3.5 w-3.5" />
                        {item.time}
                      </span>
                      <span className="rounded border border-slate-200 bg-chakramaya-surface px-2 py-0.5 text-xs font-bold text-chakramaya-navy">
                        {item.code}
                      </span>
                    </div>
                    <p className="text-base font-bold text-chakramaya-navy">{item.course}</p>
                    <p className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      {item.room}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-slate-600">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      {item.lecturer}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
