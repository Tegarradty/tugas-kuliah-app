# Daftar Tugas Kuliah (TypeScript + Vite)

Dibuat oleh Tegar Raditya Islamifasha — Teknik Informatika UIN SGD Bandung.

Aplikasi web sederhana untuk mengelola daftar tugas kuliah.
Tugas Pertemuan 6 — Pengembangan Aplikasi Web.

**Demo:** https://pawpaw.click/tugas/

## Fitur
- Menampilkan daftar tugas kuliah (urut berdasarkan deadline)
- Menambah, mengedit, dan menghapus tugas
- Status tugas: **Belum Selesai / Selesai** (klik checkbox)
- Filter status, pencarian, statistik progres
- Data tersimpan di `localStorage` browser
- Tampilan responsif (desktop & HP)

## Menjalankan
```bash
npm install          # pasang dependencies
cp .env.example .env # lalu isi nilainya
npm run dev          # mode development (http://localhost:5173)
npm run build        # cek tipe (tsc) + bundle ke folder dist/
npm run preview      # mencoba hasil build
```

## Struktur
```
src/
  types.ts    -> interface, type alias, union type
  storage.ts  -> generics (simpanData<T>, ambilData<T>, class Koleksi<T>)
  config.ts   -> membaca environment variables (import.meta.env)
  main.ts     -> logika tampilan & CRUD
  style.css   -> tampilan responsif
```

## Contoh TypeScript yang dipakai
| Konsep | Lokasi |
|---|---|
| Primitive (`string`, `number`, `boolean`) | `types.ts` (interface `Tugas`), `main.ts` (`kataCari`, `jumlahSelesai`, `selesai`) |
| Array | `daftarMataKuliah: string[]`, `Tugas[]` |
| Interface | `Tugas`, `AppConfig` |
| Type alias & union | `StatusTugas = 'Belum Selesai' \| 'Selesai'`, `Prioritas`, `FilterStatus` |
| Generics | `simpanData<T>()`, `ambilData<T>()`, `class Koleksi<T extends { id: number }>` |

## npm & semantic versioning
- `devDependencies`: `typescript`, `vite` — hanya dibutuhkan saat development/build, tidak ikut ke browser.
- `dependencies`: tidak ada, karena aplikasi ini tidak butuh library saat runtime.
- `^8.4.0` artinya boleh update minor/patch (8.x.x) tapi tidak major (9.0.0).
  `~7.0.2` artinya hanya boleh update patch (7.0.x). Format: `MAJOR.MINOR.PATCH`.

## Environment variables
- `.env` berisi konfigurasi asli dan **tidak di-push** (ada di `.gitignore`).
- `.env.example` berisi contoh/template dan di-push ke GitHub.
- Hanya variabel berawalan `VITE_` (nama & versi aplikasi) yang dibaca di browser.
  Variabel rahasia seperti `API_SECRET_KEY` / `DB_PASSWORD` tidak berawalan `VITE_`,
  sehingga tidak pernah masuk ke hasil build.
