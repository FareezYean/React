import { useState } from "react";
import HabitForm from "../components/HabitForm";
import HabitCard from "../components/HabitCard";

export default function ManagePage({
  habits,
  onCreate,
  onUpdate,
  onDelete,
  onToggleDay,
}) {
  const [editingHabit, setEditingHabit] = useState(null);

  const handleFormSubmit = (payload) => {
    if (editingHabit) {
      onUpdate({ ...payload, id: editingHabit.id });
      setEditingHabit(null);
    } else {
      onCreate(payload);
    }
  };

  const handleDeleteWithConfirm = (habit) => {
    const confirmed = window.confirm(
      `Yakin ingin menghapus kebiasaan "${habit.title}"?`
    );
    if (confirmed) {
      if (editingHabit?.id === habit.id) {
        setEditingHabit(null);
      }
      onDelete(habit.id);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Kelola Kebiasaan & Target Mingguan
        </h1>
        <p className="text-sm text-slate-600">
          Tambah kebiasaan baru, edit target mingguan, atau hapus data yang
          sudah tidak dipakai.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <HabitForm
            initialHabit={editingHabit}
            onSubmit={handleFormSubmit}
            onCancel={() => setEditingHabit(null)}
          />
        </div>

        <div className="space-y-3 lg:col-span-7">
          <h2 className="text-sm font-bold text-slate-700">
            Daftar Kebiasaan Tersimpan ({habits.length})
          </h2>

          {habits.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              Belum ada kebiasaan. Tambahkan lewat form di samping.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {habits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggleDay={onToggleDay}
                  onEdit={(item) => setEditingHabit(item)}
                  onDelete={handleDeleteWithConfirm}
                  showManageActions
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}