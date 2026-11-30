# Panduan Pengerjaan: Git, Deploy ke pawpaw.click, dan Screenshot

Jalankan semua perintah di **terminal VS Code** (Ctrl + `), pakai **Git Bash** di Windows.
Ganti `Tegarradty` dengan username GitHub kamu.

---

## 0. Persiapan
1. Ekstrak `tugas-kuliah-app.zip`, lalu buka foldernya di VS Code (File → Open Folder).
2. Jalankan:
   ```bash
   npm install
   cp .env.example .env      # di CMD/PowerShell: copy .env.example .env
   npm run dev               # buka http://localhost:5173 lalu coba aplikasinya
   ```
   File `.env` sudah ada di zip dengan nama dan versi aplikasi. Isinya boleh diubah.

---

## 1. Commit bertahap (minimal 5)
```bash
git init
git branch -M main

git add package.json package-lock.json tsconfig.json vite.config.ts index.html .gitignore .env.example public
git commit -m "chore: setup proyek Vite + TypeScript"

git add src/types.ts src/vite-env.d.ts src/config.ts
git commit -m "feat: tambah tipe data dan konfigurasi env"

git add src/storage.ts
git commit -m "feat: penyimpanan localStorage dengan generics"

git add src/main.ts src/style.css
git commit -m "feat: CRUD tugas, status, filter, dan tampilan responsif"

git add README.md PANDUAN-GIT.md
git commit -m "docs: tambah README dan panduan"

git status   # pastikan .env dan node_modules TIDAK muncul (sudah di-.gitignore)
git log --oneline
```

## 2. Push ke GitHub
1. Di github.com buat repository baru **`tugas-kuliah-app`** (Public, kosong, tanpa README).
2. Jalankan:
   ```bash
   git remote add origin https://github.com/Tegarradty/tugas-kuliah-app.git
   git push -u origin main
   ```

## 3. Dua branch + merge + merge conflict
Kedua branch sengaja mengubah **baris yang sama** (`<title>` di `index.html`) supaya terjadi conflict.

```bash
# Branch 1
git checkout -b fitur-judul
```
Ubah baris `<title>` di `index.html` menjadi:
`<title>Daftar Tugas Kuliah | TGR</title>`
```bash
git commit -am "feat: ubah judul tab browser"
git checkout main

# Branch 2
git checkout -b fitur-tampilan
```
Ubah baris `<title>` yang sama menjadi:
`<title>To-Do Kuliah Tegar</title>`
```bash
git commit -am "style: ubah judul tab versi tampilan"
git checkout main

# Merge branch 1 -> lancar
git merge fitur-judul

# Merge branch 2 -> CONFLICT
git merge fitur-tampilan
```
📸 **Screenshot:** pesan `CONFLICT (content): Merge conflict in index.html` di terminal,
dan tampilan conflict di VS Code (blok `<<<<<<<` `=======` `>>>>>>>`).

**Menyelesaikan conflict:** di VS Code klik *Accept Current*, *Accept Incoming*, atau edit manual menjadi:
`<title>Daftar Tugas Kuliah | TGR</title>`
Hapus semua penanda conflict, simpan, lalu:
```bash
git add index.html
git commit -m "fix: selesaikan merge conflict judul halaman"
git push
git log --oneline --graph --all     # 📸 screenshot grafik branch & merge
git branch -a                        # 📸 screenshot daftar branch
```

## 4. Pull Request (minimal 1)
```bash
git checkout -b update-readme
```
Tambahkan satu baris di `README.md`, misalnya di bawah judul:
`Dibuat oleh Tegar Raditya Islamifasha — Teknik Informatika UIN SGD Bandung.`
```bash
git commit -am "docs: tambah identitas pembuat di README"
git push -u origin update-readme
```
1. Buka repo di GitHub → muncul tombol **Compare & pull request** → klik.
2. Isi judul & deskripsi → **Create pull request**. 📸 screenshot
3. Klik **Merge pull request** → **Confirm merge**. 📸 screenshot halaman PR "Merged"
4. Kembali ke VS Code:
   ```bash
   git checkout main
   git pull origin main     # 📸 screenshot hasil pull
   ```

---

## 5. Build dan pasang ke pawpaw.click
```bash
npm run build
```
Hasilnya ada di folder `dist/`.

Di folder repository **website pawpaw.click** (repo GitHub Pages yang sudah ada):
1. Buat folder baru **`tugas`**.
2. Salin **seluruh isi** folder `dist/` (`index.html`, `favicon.svg`, folder `assets`) ke dalam folder `tugas/`.
3. Salin `penjelasan.html` (dari folder `untuk-pawpaw-click`) ke root website, sejajar dengan `index.html`.
   Ganti `Tegarradty` di dalamnya dengan username GitHub kamu.
4. Di `index.html` website, tambahkan 2 menu di navbar (di dalam `<ul class="ul-navbar">`):
   ```html
   <li class="li-navbar"><a class="a-navbar" href="tugas/">Aplikasi Tugas</a></li>
   <li class="li-navbar"><a class="a-navbar" href="penjelasan.html">Penjelasan</a></li>
   ```
5. Commit dan push repo website:
   ```bash
   git add .
   git commit -m "feat: tambah aplikasi daftar tugas dan halaman penjelasan"
   git push
   ```
6. Tunggu 1–2 menit, lalu cek:
   - https://pawpaw.click/tugas/
   - https://pawpaw.click/penjelasan.html

> Setiap kali aplikasi diubah: `npm run build` lalu salin ulang isi `dist/` ke folder `tugas/`.

---

## Checklist pengumpulan
- [ ] Link website: `https://pawpaw.click/tugas/` (dan `https://pawpaw.click/penjelasan.html`)
- [ ] Link repo: `https://github.com/Tegarradty/tugas-kuliah-app`
- [ ] Screenshot: daftar branch (`git branch -a`), grafik merge (`git log --graph`),
      conflict & penyelesaiannya, halaman Pull Request yang sudah di-merge, `git pull`
- [ ] Pastikan file `.env` **tidak ada** di GitHub, tapi `.env.example` ada
