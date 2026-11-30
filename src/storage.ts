// ===============================================
// Penyimpanan data (contoh Generics sederhana)
// ===============================================

/**
 * Generic function: bisa menyimpan data bertipe apa saja (T).
 */
export function simpanData<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    console.warn('Gagal menyimpan ke localStorage');
  }
}

/**
 * Generic function: mengambil data bertipe T, atau nilai default bila kosong.
 */
export function ambilData<T>(key: string, nilaiDefault: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : nilaiDefault;
  } catch {
    return nilaiDefault;
  }
}

/**
 * Generic class: koleksi item yang punya properti id bertipe number.
 * Dipakai untuk daftar tugas, tapi bisa dipakai untuk tipe lain juga.
 */
export class Koleksi<T extends { id: number }> {
  private items: T[];

  constructor(itemsAwal: T[] = []) {
    this.items = itemsAwal;
  }

  semua(): T[] {
    return [...this.items];
  }

  cari(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  tambah(item: T): void {
    this.items.push(item);
  }

  ubah(id: number, perubahan: Partial<T>): void {
    this.items = this.items.map((item) =>
      item.id === id ? { ...item, ...perubahan } : item,
    );
  }

  hapus(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
  }

  idBaru(): number {
    return this.items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  }
}
