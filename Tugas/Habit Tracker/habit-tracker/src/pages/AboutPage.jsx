export default function AboutPage() {
  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Tentang HabitFlow</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        HabitFlow adalah aplikasi pelacak kebiasaan berbasis{" "}
        <strong>Target Mingguan</strong>. Daripada menuntut kesempurnaan 7 hari
        tanpa jeda, pengguna menentukan target hari per minggu yang realistis
        dan memantau persentase ketercapaiannya.
      </p>
      <div className="border-t border-slate-100 pt-4 text-xs text-slate-500">
        <p>
          <strong>Penyimpanan data:</strong> Seluruh data kebiasaan utama
          disimpan secara lokal di browser menggunakan <code>localStorage</code>.
        </p>
        <p className="mt-1">
          <strong>Pembuat:</strong> Proyek tugas akhir pembelajaran React.js.
        </p>
      </div>
    </div>
  );
}