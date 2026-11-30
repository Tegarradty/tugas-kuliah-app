import type { AppConfig } from './types';

// ===============================================
// Konfigurasi dari environment variables (.env)
// Hanya variabel berawalan VITE_ yang ikut ke browser.
// Variabel rahasia (tanpa awalan VITE_) TIDAK akan pernah
// masuk ke hasil build, jadi aman tidak tampil di website.
// ===============================================

export const config: AppConfig = {
  namaAplikasi: import.meta.env.VITE_APP_NAME ?? 'Daftar Tugas Kuliah',
  versi: import.meta.env.VITE_APP_VERSION ?? '1.0.0',
  pembuat: import.meta.env.VITE_APP_AUTHOR ?? 'Mahasiswa',
  storageKey: import.meta.env.VITE_STORAGE_KEY ?? 'tugas-kuliah',
};
