import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function WeeklyChart({ habits }) {
  if (!habits.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        Belum ada data kebiasaan untuk ditampilkan pada grafik.
      </div>
    );
  }

  const data = {
    labels: habits.map((item) => item.title),
    datasets: [
      {
        label: "Hari Selesai",
        data: habits.map((item) => item.completedDays.length),
        backgroundColor: "rgba(15, 23, 42, 0.85)",
        borderRadius: 6,
      },
      {
        label: "Target Mingguan",
        data: habits.map((item) => item.weeklyTarget),
        backgroundColor: "rgba(148, 163, 184, 0.45)",
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax: 7,
        ticks: { stepSize: 1 },
      },
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="mb-3 text-base font-bold text-slate-900">
        Perbandingan Hari Selesai vs Target Mingguan
      </h2>
      <Bar data={data} options={options} />
    </div>
  );
}