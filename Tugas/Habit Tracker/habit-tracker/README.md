# DESIGN — HabitFlow

## Masalah dan pengguna
- Masalah yang ingin saya selesaikan: Target harian kaku sering membuat orang berhenti saat terlewat satu hari; target mingguan membantu mengukur konsistensi secara fleksibel.
- Pengguna utama: Pelajar, mahasiswa, atau pekerja mandiri yang ingin memantau kebiasaan mingguan.
- Aksi utama pengguna: Menambah/mengedit kebiasaan dengan target mingguan, menandai hari selesai, mencari/memfilter kebiasaan, melihat detail, dan memantau grafik progres.

## Fitur
- Fitur wajib yang akan saya buat: CRUD kebiasaan (satu form tambah & edit), search, filter, detail, konfirmasi hapus, validasi form, fetch() + useEffect (loading/error), localStorage via custom hook, routing lengkap, dan desain responsif.
- Fitur unik pilihan saya: Target mingguan (1–7 hari/minggu) dengan persentase capaian, status tercapai/berjalan, dan grafik Chart.js.
- Tambahan jika semua fitur wajib sudah lolos uji: Reset centang pekan baru dengan konfirmasi.

## Halaman dan alur pengguna
| Route | Isi halaman | Aksi utama |
|---|---|---|
| / | Sambutan, ringkasan, 3 kartu statistik, dan 1 grafik Chart.js | Memantau capaian mingguan dan membuka halaman lain |
| /explore | Daftar kebiasaan, pencarian nama, filter kategori/status, dan panel API | Mencari, menyaring, menandai hari, dan membuka detail |
| /explore/:id | Detail kebiasaan, target mingguan, hari selesai, dan pesan jika ID tidak ada | Menandai hari atau kembali ke daftar |
| /manage | Form terpadu tambah/edit kebiasaan dan daftar kelola (edit/hapus) | Menambah, mengedit, atau menghapus kebiasaan |
| /about | Tujuan aplikasi, fitur target mingguan, dan info pembuat aman | Membaca ringkasan proyek |
| * | Pesan URL tidak ditemukan dan tautan kembali | Kembali ke `/` |

Alur utama: Buka `/manage` → tambah kebiasaan dengan target mingguan → cek `/explore` dan `/explore/:id` → edit item → refresh halaman → pastikan tersimpan di `localStorage`.

## Sketsa tampilan
- Desktop: Navbar atas dengan penanda rute aktif, grid multi-kolom untuk statistik/grafik, dan layout 2 kolom di halaman kelola.
- Mobile: Navbar ringkas dan tumpukan vertikal 1 kolom agar mudah dipakai di layar ponsel.
- Gaya: Tailwind CSS v4 dengan palet netral, border tegas, dan badge status jelas.
- Kondisi UI: Daftar kosong, pesan validasi form, status loading/error pada fetch API, dan pesan ID/URL tidak valid.

## Model data
- Nama entitas utama: Habit (Kebiasaan)
- Field dan tipe data: `id` (string), `title` (string), `category` (string), `weeklyTarget` (number, 1-7), `completedDays` (string[]), `notes` (string)
- Contoh satu item: `{ "id": "habit-1", "title": "Latihan fisik", "category": "Kesehatan", "weeklyTarget": 5, "completedDays": ["Sen", "Rab"], "notes": "30 menit" }`
- Sumber data awal: `src/data/initialHabits.js` saat `localStorage` kosong
- Key localStorage: `weekly_habit_tracker_items_v1`
- API baca-saja dan lokasi tampilannya: JSONPlaceholder (`https://jsonplaceholder.typicode.com/todos?_limit=4`) di panel referensi pada `/explore` (tidak memengaruhi data lokal).

## Komponen dan aliran data
| Komponen | Tanggung jawab | Props / callback |
|---|---|---|
| Navbar | Navigasi rute & penanda menu aktif | `NavLink` otomatis dari `react-router` |
| StatCard | Kartu angka ringkasan | `label`, `value`, `subtitle` |
| SearchBar | Pencarian judul & filter kategori/status | `search`, `onSearchChange`, `category`, `onCategoryChange`, `statusFilter`, `onStatusFilterChange` |
| HabitCard | Kartu kebiasaan, progres target mingguan, dan aksi | `habit`, `onToggleDay`, `onEdit`, `onDelete`, `showManageActions` |
| HabitForm | Satu form tambah & edit dengan validasi | `initialHabit`, `onSubmit`, `onCancel` |
| WeeklyChart | Grafik progres target mingguan (Chart.js) | `habits` |
| ApiInspirationPanel | Fetch API publik (`loading`, `error`, hasil) | tidak mengubah `habits` lokal |

- Pemilik state daftar: `App.jsx` melalui custom hook `useLocalStorage`.
- Setelah form disimpan: State `habits` diperbarui secara immutable (`map` / spread) dan otomatis tersimpan ke `localStorage`.
- Hook yang dipakai: `useLocalStorage`, `useState`, `useEffect`, `useMemo`.
- Angka ringkasan dan grafik dihitung dari: State `habits` di `App.jsx`.

## Kriteria selesai
-  Pengguna dapat menambah, melihat, mengedit, dan menghapus item.
-  Perubahan tetap ada setelah refresh.
-  Search, filter, detail, statistik, dan fitur unik berfungsi.
-  Loading/error API, input invalid, dan rute tidak valid bisa didemokan.
-  Tampilan ponsel dan desktop sudah diuji.

## Link
-jam.dev : https://jam.dev/c/bbb4d73e-83c3-4de3-8645-0361f4ad812b
-github : https://github.com/fareezyean/react
-website : https://yourhabitapp.vercel.app