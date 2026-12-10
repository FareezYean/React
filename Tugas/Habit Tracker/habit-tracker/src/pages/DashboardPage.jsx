import { useMemo } from "react";
import { Link } from "react-router";
import StatCard from "../components/StatCard";
import WeeklyChart from "../components/WeeklyChart";

export default function DashboardPage({ habits }) {
  const stats = useMemo(() => {
    const totalHabits = habits.length;
    const achievedCount = habits.filter(
      (h) => h.completedDays.length >= (h.weeklyTarget || 1)
    ).length;

    const avgProgress =
      totalHabits === 0
        ? 0
        : Math.round(
            habits.reduce((acc, item) => {
              const pct = Math.min(
                100,
                (item.completedDays.length / (item.weeklyTarget || 1)) * 100
              );
              return acc + pct;
            }, 0) / totalHabits
          );

    return { totalHabits, achievedCount, avgProgress };
  }, [habits]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            Dashboard Target Mingguan
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Selamat datang! Pantau konsistensi kebiasaan berdasarkan target harian
            per minggu.
          </p>
        </div>
        <Link
          to="/manage"
          className="inline-block rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-slate-800"
        >
          + Kelola Kebiasaan
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Kebiasaan"
          value={stats.totalHabits}
          subtitle="Kebiasaan aktif tersimpan"
        />
        <StatCard
          label="Target Mingguan Tercapai"
          value={`${stats.achievedCount} / ${stats.totalHabits}`}
          subtitle="Memenuhi target hari/minggu"
        />
        <StatCard
          label="Rata-rata Capaian"
          value={`${stats.avgProgress}%`}
          subtitle="Akumulasi progres mingguan"
        />
      </div>

      <WeeklyChart habits={habits} />
    </div>
  );
}