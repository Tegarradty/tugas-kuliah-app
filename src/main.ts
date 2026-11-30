import './style.css';
import { config } from './config';
import { Koleksi, ambilData, simpanData } from './storage';
import type { FilterStatus, Prioritas, Tugas, TugasInput } from './types';

// ---------- Data awal ----------
// Array of string: daftar mata kuliah semester ini
const daftarMataKuliah: string[] = [
  'Manajemen Basis Data',
  'Jaringan Komputer',
  'Pengembangan Aplikasi Web',
  'Interaksi Manusia dan Komputer',
  'Manajemen Proyek Perangkat Lunak',
  'Kewirausahaan & Etika Bisnis',
  'Pengembangan Aplikasi Mobile',
];

const daftarPrioritas: Prioritas[] = ['Rendah', 'Sedang', 'Tinggi'];

const contohTugas: Tugas[] = [
  {
    id: 1,
    judul: 'Aplikasi Tugas dengan TypeScript & Vite',
    mataKuliah: 'Pengembangan Aplikasi Web',
    deskripsi: 'Tugas Pertemuan 6: CRUD tugas, Git, npm, env.',
    deadline: '2026-12-07',
    prioritas: 'Tinggi',
    status: 'Belum Selesai',
    selesai: false,
    dibuatPada: Date.now(),
  },
  {
    id: 2,
    judul: 'Rancangan UI aplikasi keuangan di Figma',
    mataKuliah: 'Interaksi Manusia dan Komputer',
    deskripsi: 'Project design UAS kelompok.',
    deadline: '2026-12-14',
    prioritas: 'Sedang',
    status: 'Belum Selesai',
    selesai: false,
    dibuatPada: Date.now(),
  },
  {
    id: 3,
    judul: 'Packet Tracer ITN',
    mataKuliah: 'Jaringan Komputer',
    deskripsi: 'Skills assessment Netacad.',
    deadline: '2026-11-25',
    prioritas: 'Rendah',
    status: 'Selesai',
    selesai: true,
    dibuatPada: Date.now(),
  },
];

// ---------- State ----------
const tugas = new Koleksi<Tugas>(ambilData<Tugas[]>(config.storageKey, contohTugas));
let filterAktif: FilterStatus = 'Semua';
let kataCari: string = '';
let idSedangDiedit: number | null = null;

// ---------- Helper ----------
function el<T extends HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Elemen ${selector} tidak ditemukan`);
  return node;
}

function escapeHtml(teks: string): string {
  const map: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return teks.replace(/[&<>"']/g, (c) => map[c]);
}

function formatTanggal(iso: string): string {
  if (!iso) return '-';
  return new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

function sisaHari(iso: string): number {
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  const target = new Date(iso + 'T00:00:00');
  return Math.round((target.getTime() - hariIni.getTime()) / 86_400_000);
}

function simpan(): void {
  simpanData<Tugas[]>(config.storageKey, tugas.semua());
}

// ---------- Kerangka halaman ----------
document.title = config.namaAplikasi;
el<HTMLDivElement>('#app').innerHTML = `
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="../">← pawpaw.click</a>
      <span class="brand-title">${escapeHtml(config.namaAplikasi)}</span>
      <span class="badge-versi">v${escapeHtml(config.versi)}</span>
    </div>
  </header>

  <main class="wrap">
    <section class="stats" id="stats"></section>

    <section class="card">
      <h2 id="form-judul">Tambah Tugas Baru</h2>
      <form id="form-tugas" autocomplete="off">
        <div class="grid">
          <label class="full">Judul tugas
            <input name="judul" required maxlength="100" placeholder="mis. Laporan praktikum 5" />
          </label>
          <label>Mata kuliah
            <select name="mataKuliah" required>
              ${daftarMataKuliah.map((mk) => `<option>${escapeHtml(mk)}</option>`).join('')}
            </select>
          </label>
          <label>Deadline
            <input type="date" name="deadline" required />
          </label>
          <label>Prioritas
            <select name="prioritas">
              ${daftarPrioritas.map((p) => `<option ${p === 'Sedang' ? 'selected' : ''}>${p}</option>`).join('')}
            </select>
          </label>
          <label class="full">Deskripsi (opsional)
            <textarea name="deskripsi" rows="2" maxlength="300" placeholder="Catatan singkat"></textarea>
          </label>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn btn-primary" id="btn-simpan">Tambah Tugas</button>
          <button type="button" class="btn btn-ghost" id="btn-batal" hidden>Batal Edit</button>
        </div>
      </form>
    </section>

    <section class="card">
      <div class="list-head">
        <h2>Daftar Tugas</h2>
        <input type="search" id="cari" placeholder="Cari tugas…" />
      </div>
      <div class="filters" id="filters"></div>
      <ul class="list" id="list"></ul>
    </section>
  </main>

  <footer class="foot">
    ${escapeHtml(config.namaAplikasi)} v${escapeHtml(config.versi)} · dibuat oleh ${escapeHtml(config.pembuat)}
    · TypeScript + Vite
  </footer>
`;

const form = el<HTMLFormElement>('#form-tugas');
const btnSimpan = el<HTMLButtonElement>('#btn-simpan');
const btnBatal = el<HTMLButtonElement>('#btn-batal');
const formJudul = el<HTMLHeadingElement>('#form-judul');

// ---------- Render ----------
function render(): void {
  const semua = tugas.semua();
  const jumlahSelesai: number = semua.filter((t) => t.selesai).length;
  const jumlahBelum: number = semua.length - jumlahSelesai;
  const persen: number = semua.length ? Math.round((jumlahSelesai / semua.length) * 100) : 0;

  el('#stats').innerHTML = `
    <div class="stat"><span class="stat-num">${semua.length}</span><span>Total</span></div>
    <div class="stat"><span class="stat-num warn">${jumlahBelum}</span><span>Belum Selesai</span></div>
    <div class="stat"><span class="stat-num ok">${jumlahSelesai}</span><span>Selesai</span></div>
    <div class="stat progress-stat">
      <span>Progres ${persen}%</span>
      <div class="bar"><div class="bar-fill" style="width:${persen}%"></div></div>
    </div>
  `;

  const filters: FilterStatus[] = ['Semua', 'Belum Selesai', 'Selesai'];
  el('#filters').innerHTML = filters
    .map((f) => `<button class="chip ${f === filterAktif ? 'active' : ''}" data-filter="${f}">${f}</button>`)
    .join('');

  const tampil = semua
    .filter((t) => filterAktif === 'Semua' || t.status === filterAktif)
    .filter((t) => (t.judul + ' ' + t.mataKuliah + ' ' + t.deskripsi).toLowerCase().includes(kataCari))
    .sort((a, b) => Number(a.selesai) - Number(b.selesai) || a.deadline.localeCompare(b.deadline));

  const list = el<HTMLUListElement>('#list');
  if (tampil.length === 0) {
    list.innerHTML = `<li class="empty">Belum ada tugas di sini.</li>`;
    return;
  }

  list.innerHTML = tampil
    .map((t) => {
      const sisa = sisaHari(t.deadline);
      const info = t.selesai
        ? ''
        : sisa < 0
          ? `<span class="due late">Terlambat ${-sisa} hari</span>`
          : sisa === 0
            ? `<span class="due late">Hari ini</span>`
            : `<span class="due">${sisa} hari lagi</span>`;
      return `
      <li class="item ${t.selesai ? 'done' : ''} ${idSedangDiedit === t.id ? 'editing' : ''}">
        <label class="check" title="Ubah status">
          <input type="checkbox" data-aksi="toggle" data-id="${t.id}" ${t.selesai ? 'checked' : ''} />
          <span></span>
        </label>
        <div class="item-body">
          <div class="item-title">${escapeHtml(t.judul)}</div>
          <div class="item-meta">
            <span class="mk">${escapeHtml(t.mataKuliah)}</span>
            <span>📅 ${formatTanggal(t.deadline)}</span>
            ${info}
          </div>
          ${t.deskripsi ? `<p class="item-desc">${escapeHtml(t.deskripsi)}</p>` : ''}
          <div class="tags">
            <span class="status ${t.selesai ? 'status-ok' : 'status-wait'}">${t.status}</span>
            <span class="prio prio-${t.prioritas.toLowerCase()}">${t.prioritas}</span>
          </div>
        </div>
        <div class="item-actions">
          <button class="btn btn-small" data-aksi="edit" data-id="${t.id}">Edit</button>
          <button class="btn btn-small btn-danger" data-aksi="hapus" data-id="${t.id}">Hapus</button>
        </div>
      </li>`;
    })
    .join('');
}

// ---------- Form ----------
function bacaForm(): TugasInput {
  const data = new FormData(form);
  return {
    judul: String(data.get('judul') ?? '').trim(),
    mataKuliah: String(data.get('mataKuliah') ?? daftarMataKuliah[0]),
    deskripsi: String(data.get('deskripsi') ?? '').trim(),
    deadline: String(data.get('deadline') ?? ''),
    prioritas: (data.get('prioritas') as Prioritas) ?? 'Sedang',
  };
}

function resetForm(): void {
  form.reset();
  idSedangDiedit = null;
  formJudul.textContent = 'Tambah Tugas Baru';
  btnSimpan.textContent = 'Tambah Tugas';
  btnBatal.hidden = true;
}

function mulaiEdit(id: number): void {
  const t = tugas.cari(id);
  if (!t) return;
  idSedangDiedit = id;
  (form.elements.namedItem('judul') as HTMLInputElement).value = t.judul;
  (form.elements.namedItem('mataKuliah') as HTMLSelectElement).value = t.mataKuliah;
  (form.elements.namedItem('deadline') as HTMLInputElement).value = t.deadline;
  (form.elements.namedItem('prioritas') as HTMLSelectElement).value = t.prioritas;
  (form.elements.namedItem('deskripsi') as HTMLTextAreaElement).value = t.deskripsi;
  formJudul.textContent = 'Edit Tugas';
  btnSimpan.textContent = 'Simpan Perubahan';
  btnBatal.hidden = false;
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = bacaForm();
  if (!input.judul || !input.deadline) return;

  if (idSedangDiedit !== null) {
    tugas.ubah(idSedangDiedit, input);
  } else {
    tugas.tambah({
      ...input,
      id: tugas.idBaru(),
      status: 'Belum Selesai',
      selesai: false,
      dibuatPada: Date.now(),
    });
  }
  simpan();
  resetForm();
  render();
});

btnBatal.addEventListener('click', () => {
  resetForm();
  render();
});

// ---------- Aksi pada daftar ----------
el('#list').addEventListener('click', (e) => {
  const target = (e.target as HTMLElement).closest<HTMLElement>('[data-aksi]');
  if (!target || target.dataset.aksi === 'toggle') return;
  const id = Number(target.dataset.id);

  if (target.dataset.aksi === 'edit') mulaiEdit(id);

  if (target.dataset.aksi === 'hapus') {
    const t = tugas.cari(id);
    if (t && confirm(`Hapus tugas "${t.judul}"?`)) {
      tugas.hapus(id);
      if (idSedangDiedit === id) resetForm();
      simpan();
      render();
    }
  }
});

el('#list').addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement;
  if (input.dataset.aksi !== 'toggle') return;
  const selesai: boolean = input.checked;
  tugas.ubah(Number(input.dataset.id), { selesai, status: selesai ? 'Selesai' : 'Belum Selesai' });
  simpan();
  render();
});

el('#filters').addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-filter]');
  if (!btn) return;
  filterAktif = btn.dataset.filter as FilterStatus;
  render();
});

el<HTMLInputElement>('#cari').addEventListener('input', (e) => {
  kataCari = (e.target as HTMLInputElement).value.toLowerCase().trim();
  render();
});

render();
