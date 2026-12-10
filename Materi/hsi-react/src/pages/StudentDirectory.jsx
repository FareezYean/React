import { useEffect, useState } from "react";
import StudentDirectoryCard from "../components/StudentDirectoryCard";
import { useLocalStorage } from "../hooks/useLocalStorage";

const STUDENTS_URL = "https://jsonplaceholder.typicode.com/users";

export default function StudentDirectory() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useLocalStorage("hsi-directory-favorites", []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStudents() {
      try {
        const response = await fetch(STUDENTS_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        setStudents(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Gagal memuat direktori. Cek koneksi lalu muat ulang halaman.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadStudents();
    return () => controller.abort();
  }, []);

  function toggleFavorite(studentId) {
    setFavoriteIds((previous) =>
      previous.includes(studentId)
        ? previous.filter((id) => id !== studentId)
        : [...previous, studentId],
    );
  }

  const search = query.trim().toLowerCase();
  const visibleStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search),
  );

  return (
    <main className="student-directory">
      <header className="student-directory__header">
        <h1>Direktori Siswa</h1>
        <p className="student-directory__count">Favorit: {favoriteIds.length}</p>
      </header>

      <div className="student-directory__content">
        {loading && (
          <p className="student-directory__message" role="status">Memuat data siswa...</p>
        )}
        {error && <p className="student-directory__error" role="alert">{error}</p>}

        {!loading && !error && (
          <>
            <div className="student-directory__field">
              <label htmlFor="student-search">Cari nama</label>
              <input
                id="student-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            {visibleStudents.length === 0 && (
              <p className="student-directory__message">Tidak ada siswa yang cocok.</p>
            )}

            <div className="student-directory__grid">
              {visibleStudents.map((student) => (
                <StudentDirectoryCard
                  key={student.id}
                  student={student}
                  isFavorite={favoriteIds.includes(student.id)}
                  onToggle={toggleFavorite}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
