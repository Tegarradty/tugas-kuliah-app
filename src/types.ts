// ===============================================
// Kumpulan tipe data aplikasi (contoh fitur TypeScript)
// ===============================================

// Type alias + union type: status hanya boleh salah satu dari dua nilai ini
export type StatusTugas = 'Belum Selesai' | 'Selesai';

// Type alias + union type untuk prioritas
export type Prioritas = 'Rendah' | 'Sedang' | 'Tinggi';

// Type alias + union type untuk filter tampilan
export type FilterStatus = 'Semua' | StatusTugas;

// Interface: bentuk satu data tugas kuliah
export interface Tugas {
  id: number;            // primitive: number
  judul: string;         // primitive: string
  mataKuliah: string;
  deskripsi: string;
  deadline: string;      // format YYYY-MM-DD
  prioritas: Prioritas;
  status: StatusTugas;
  selesai: boolean;      // primitive: boolean
  dibuatPada: number;
}

// Type alias turunan: data dari form (tanpa field yang dibuat otomatis)
export type TugasInput = Omit<Tugas, 'id' | 'status' | 'selesai' | 'dibuatPada'>;

// Interface untuk konfigurasi aplikasi dari environment variables
export interface AppConfig {
  namaAplikasi: string;
  versi: string;
  pembuat: string;
  storageKey: string;
}
