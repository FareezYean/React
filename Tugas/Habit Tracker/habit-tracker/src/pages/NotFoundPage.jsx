import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
        404
      </p>
      <h1 className="mt-1 text-xl font-bold text-slate-900">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Alamat URL yang kamu buka tidak tersedia di aplikasi ini.
      </p>
      <Link
        to="/"
        className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Kembali ke Dashboard
      </Link>
    </div>
  );
}