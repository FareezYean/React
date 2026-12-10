import { Link } from "react-router";
import { DAYS_OF_WEEK } from "../data/initialHabits";

export default function HabitCard({
  habit,
  onToggleDay,
  onEdit,
  onDelete,
  showManageActions = false,
}) {
  const doneDaysCount = habit.completedDays.length;
  const target = habit.weeklyTarget || 1;
  const percentage = Math.min(100, Math.round((doneDaysCount / target) * 100));
  const isAchieved = doneDaysCount >= target;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
              {habit.category}
            </span>
            <h3 className="mt-1.5 text-base font-bold text-slate-900">
              {habit.title}
            </h3>
          </div>

          <span
            className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
              isAchieved
                ? "bg-emerald-100 text-emerald-800"
                : "bg-amber-100 text-amber-800"
            }`}
          >
            {isAchieved ? "Target Tercapai" : "Berjalan"}
          </span>
        </div>

        <div className="mt-3">
          <div className="mb-1 flex justify-between text-xs text-slate-600">
            <span>
              Target mingguan: <strong>{doneDaysCount}</strong> /{" "}
              <strong>{target}</strong> hari
            </span>
            <span className="font-semibold text-slate-800">{percentage}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full transition-all ${
                isAchieved ? "bg-emerald-600" : "bg-slate-900"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {onToggleDay && (
          <div className="mt-3">
            <p className="mb-1.5 text-xs text-slate-500">Tandai hari selesai:</p>
            <div className="grid grid-cols-7 gap-1">
              {DAYS_OF_WEEK.map((day) => {
                const active = habit.completedDays.includes(day);
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => onToggleDay(habit.id, day)}
                    className={`rounded-md border py-1 text-[11px] font-semibold transition ${
                      active
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
        <Link
          to={`/explore/${habit.id}`}
          className="font-semibold text-slate-900 underline underline-offset-4 hover:text-slate-600"
        >
          Lihat detail →
        </Link>

        {showManageActions && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onEdit(habit)}
              className="rounded-md border border-slate-300 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(habit)}
              className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1 font-medium text-red-700 hover:bg-red-100"
            >
              Hapus
            </button>
          </div>
        )}
      </div>
    </article>
  );
}