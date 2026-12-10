import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=4";

export default function ApiInspirationPanel() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading"); // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadSuggestions() {
      setStatus("loading");
      setErrorMsg("");

      try {
        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const json = await res.json();
        if (!ignore) {
          setItems(json);
          setStatus("success");
        }
      } catch (err) {
        if (!ignore) {
          setErrorMsg(
            "Gagal memuat inspirasi tugas dari API publik. Data kebiasaan lokal tetap aman digunakan."
          );
          setStatus("error");
        }
      }
    }

    loadSuggestions();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">
          Inspirasi Rutinitas Contoh (JSONPlaceholder API)
        </h2>
        <span className="text-[11px] text-slate-500">Read-only</span>
      </div>

      {status === "loading" && (
        <p className="text-xs text-slate-500">Memuat inspirasi rutinitas...</p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700"
        >
          {errorMsg}
        </p>
      )}

      {status === "success" && items.length === 0 && (
        <p className="text-xs text-slate-500">Tidak ada data inspirasi.</p>
      )}

      {status === "success" && items.length > 0 && (
        <ul className="space-y-1.5 text-xs text-slate-700">
          {items.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2"
            >
              <span className="pr-2 capitalize">{todo.title}</span>
              <span className="shrink-0 rounded bg-slate-200 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                {todo.completed ? "Contoh Selesai" : "Contoh Aktif"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}