import { useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import HabitCard from "../components/HabitCard";
import ApiInspirationPanel from "../components/ApiInspirationPanel";

export default function ExplorePage({ habits, onToggleDay }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filteredHabits = useMemo(() => {
    return habits.filter((habit) => {
      const matchesQuery = habit.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());

      const matchesCategory =
        selectedCategory === "ALL" || habit.category === selectedCategory;

      const isAchieved =
        habit.completedDays.length >= (habit.weeklyTarget || 1);
      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACHIEVED" && isAchieved) ||
        (statusFilter === "IN_PROGRESS" && !isAchieved);

      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [habits, searchQuery, selectedCategory, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">
          Explore Daftar Kebiasaan
        </h1>
        <p className="text-sm text-slate-600">
          Cari kebiasaan, saring berdasarkan kategori atau target mingguan, dan
          tandai hari selesai.
        </p>
      </div>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      {filteredHabits.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Tidak ada kebiasaan yang cocok dengan filter atau kata kunci saat ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggleDay={onToggleDay}
            />
          ))}
        </div>
      )}

      <ApiInspirationPanel />
    </div>
  );
}