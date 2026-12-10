import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import useLocalStorage from "./hooks/useLocalStorage";
import { INITIAL_HABITS } from "./data/initialHabits";
import DashboardPage from "./pages/DashboardPage";
import ExplorePage from "./pages/ExplorePage";
import HabitDetailPage from "./pages/HabitDetailPage";
import ManagePage from "./pages/ManagePage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  const [habits, setHabits] = useLocalStorage(
    "weekly_habit_tracker_items_v1",
    INITIAL_HABITS
  );

  const handleCreateHabit = (newHabit) => {
    setHabits((prev) => [{ ...newHabit, id: crypto.randomUUID() }, ...prev]);
  };

  const handleUpdateHabit = (updatedHabit) => {
    setHabits((prev) =>
      prev.map((item) => (item.id === updatedHabit.id ? updatedHabit : item))
    );
  };

  const handleDeleteHabit = (id) => {
    setHabits((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleDay = (id, day) => {
    setHabits((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const exists = item.completedDays.includes(day);
        const completedDays = exists
          ? item.completedDays.filter((d) => d !== day)
          : [...item.completedDays, day];
        return { ...item, completedDays };
      })
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-6">
          <Routes>
            <Route path="/" element={<DashboardPage habits={habits} />} />
            <Route
              path="/explore"
              element={
                <ExplorePage habits={habits} onToggleDay={handleToggleDay} />
              }
            />
            <Route
              path="/explore/:id"
              element={
                <HabitDetailPage
                  habits={habits}
                  onToggleDay={handleToggleDay}
                />
              }
            />
            <Route
              path="/manage"
              element={
                <ManagePage
                  habits={habits}
                  onCreate={handleCreateHabit}
                  onUpdate={handleUpdateHabit}
                  onDelete={handleDeleteHabit}
                  onToggleDay={handleToggleDay}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}