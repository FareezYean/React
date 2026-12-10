export const DAYS_OF_WEEK = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export const HABIT_CATEGORIES = [
  "Kesehatan",
  "Belajar",
  "Produktivitas",
  "Keseimbangan",
];

export const INITIAL_HABITS = [
  {
    id: "habit-1",
    title: "Latihan fisik / calisthenics",
    category: "Kesehatan",
    weeklyTarget: 5,
    completedDays: ["Sen", "Rab", "Jum"],
    notes: "Sesi 30 menit rutin untuk menjaga kebugaran mingguan.",
  },
  {
    id: "habit-2",
    title: "Belajar React & baca dokumentasi",
    category: "Belajar",
    weeklyTarget: 5,
    completedDays: ["Sen", "Sel", "Rab", "Kam", "Jum"],
    notes: "Fokus pada komponen reusable, state lifting, dan routing.",
  },
  {
    id: "habit-3",
    title: "Evaluasi target mingguan & catatan",
    category: "Produktivitas",
    weeklyTarget: 4,
    completedDays: ["Sel", "Kam"],
    notes: "Cek capaian hari selesai dibanding target mingguan.",
  },
  {
    id: "habit-4",
    title: "Membaca buku 20 halaman",
    category: "Keseimbangan",
    weeklyTarget: 4,
    completedDays: ["Sen", "Rab", "Sab", "Min"],
    notes: "Membaca santai tanpa distraksi layar.",
  },
];