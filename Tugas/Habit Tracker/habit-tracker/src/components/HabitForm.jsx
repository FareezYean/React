import { useEffect, useState } from "react";
import { HABIT_CATEGORIES } from "../data/initialHabits";

const EMPTY_FORM = {
  title: "",
  category: HABIT_CATEGORIES[0],
  weeklyTarget: 5,
  notes: "",
};

export default function HabitForm({ initialHabit, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (initialHabit) {
      setFormData({
        title: initialHabit.title,
        category: initialHabit.category,
        weeklyTarget: initialHabit.weeklyTarget,
        notes: initialHabit.notes || "",
      });
      setErrorMessage("");
    } else {
      setFormData(EMPTY_FORM);
      setErrorMessage("");
    }
  }, [initialHabit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "weeklyTarget" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();

    if (trimmedTitle.length < 3) {
      setErrorMessage("Nama kebiasaan wajib diisi minimal 3 karakter.");
      return;
    }

    if (
      Number.isNaN(formData.weeklyTarget) ||
      formData.weeklyTarget < 1 ||
      formData.weeklyTarget > 7
    ) {
      setErrorMessage("Target mingguan harus antara 1 sampai 7 hari.");
      return;
    }

    setErrorMessage("");
    onSubmit({
      ...(initialHabit ? initialHabit : { completedDays: [] }),
      title: trimmedTitle,
      category: formData.category,
      weeklyTarget: formData.weeklyTarget,
      notes: formData.notes.trim(),
    });

    if (!initialHabit) {
      setFormData(EMPTY_FORM);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-slate-900">
          {initialHabit ? "Edit Kebiasaan" : "Tambah Kebiasaan Baru"}
        </h2>
        {initialHabit && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            Batal edit
          </button>
        )}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
        >
          {errorMessage}
        </div>
      )}

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">
          Nama kebiasaan *
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Contoh: Lari pagi 20 menit"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Kategori
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          >
            {HABIT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700">
            Target mingguan (hari) *
          </label>
          <select
            name="weeklyTarget"
            value={formData.weeklyTarget}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6, 7].map((dayCount) => (
              <option key={dayCount} value={dayCount}>
                {dayCount} hari / minggu
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-700">
          Catatan (opsional)
        </label>
        <textarea
          name="notes"
          rows="2"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Catatan tambahan atau aturan target..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
      >
        {initialHabit ? "Simpan Perubahan" : "Simpan Kebiasaan"}
      </button>
    </form>
  );
}