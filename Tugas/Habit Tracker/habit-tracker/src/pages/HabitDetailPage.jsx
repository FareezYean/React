import { Link, useParams } from "react-router";
import { DAYS_OF_WEEK } from "../data/initialHabits";

export default function HabitDetailPage({ habits, onToggleDay }) {
  const { id } = useParams();
  const habit = habits.find((item) => item.id === id);

  if (!habit) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center">
        <h1 className="text-lg font-bold text-slate-900">
          Kebiasaan Tidak Ditemukan
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Data dengan ID <span className="font-mono">{id}</span> tidak tersedia
          atau sudah dihapus.
        </p>
        <Link
          to="/explore"
          className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Kembali ke Explore
        </Link>
      </div>
    );
  }

  const doneCount = habit.completedDays.length;
  const target = habit.weeklyTarget || 1;
  const pct = Math.min(100, Math.round((doneCount / target) * 100));

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
          {habit.category}
        </span>
        <Link
          to="/explore"
          className="text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          ← Kembali ke daftar
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-slate-900">{habit.title}</h1>
      <p className="text-sm text-slate-600">
        {habit.notes || "Tidak ada catatan tambahan untuk kebiasaan ini."}
      </p>

      <div className="rounded-lg bg-slate-50 p-4 text-sm">
        <p>
          <strong>Target Mingguan:</strong> {target} hari / minggu
        </p>
        <p className="mt-1">
          <strong>Capaian Saat Ini:</strong> {doneCount} hari ({pct}%) —{" "}
          <strong>
            {doneCount >= target ? "Target Tercapai" : "Dalam Progres"}
          </strong>
        </p>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Centang Hari Selesai Minggu Ini
        </p>
        <div className="grid grid-cols-7 gap-2">
          {DAYS_OF_WEEK.map((day) => {
            const active = habit.completedDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => onToggleDay(habit.id, day)}
                className={`rounded-lg border py-2 text-xs font-semibold ${
                  active
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-700"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}