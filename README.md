# Website PT. Krisna Dwi Mitra

Website statis (HTML, CSS, JavaScript biasa). Tanpa framework, tanpa database, tanpa proses build. Cukup unggah semua file ke hosting.

## Deploy Netlify

Folder ini menyertakan `netlify.toml` untuk publish statis. Setelah tersambung ke GitHub atau GitHub Pages, Netlify dapat melakukan deploy otomatis untuk setiap perubahan.

## Editing dengan Claude

Gunakan `CLAUDE.md` sebagai panduan proyek saat membuka folder ini di Claude Code atau editor yang mendukung instruksi proyek Claude. Jangan mengubah data perusahaan atau klaim merek sebelum data resmi tersedia.

## Isi folder

```
index.html        Halaman utama
css/style.css     Seluruh gaya dan warna
js/main.js        Skrip formulir kontak
images/           Taruh foto dan logo di sini
favicon.svg       Ikon tab browser
404.html          Halaman tidak ditemukan
robots.txt        Aturan mesin pencari
sitemap.xml       Peta situs
.htaccess         Pengaturan Apache (cache, kompresi, HTTPS)
```

## Cara memasang

### Opsi A: Hosting cPanel (Niagahoster, Rumahweb, IDwebhost, dll.)
1. Masuk cPanel, buka **File Manager**, masuk ke folder `public_html`.
2. Unggah semua isi folder ini (termasuk file `.htaccess`; aktifkan "Show Hidden Files" jika tidak terlihat). Boleh unggah zip lalu **Extract**.
3. Pastikan `index.html` langsung berada di `public_html`, bukan di dalam subfolder.
4. Arahkan domain `krisnadwimitra.co.id` ke hosting (nameserver dari hosting) lalu aktifkan SSL gratis (AutoSSL / Let's Encrypt) di cPanel.
5. Setelah HTTPS aktif, hapus tanda `#` pada 3 baris terakhir `.htaccess` agar semua pengunjung diarahkan ke HTTPS.

### Opsi B: Netlify atau Cloudflare Pages (gratis)
1. Daftar, pilih **Add new site** lalu **Deploy manually** (drag and drop folder ini).
2. Buka pengaturan **Domain**, tambahkan `krisnadwimitra.co.id`, lalu ikuti petunjuk DNS yang ditampilkan.
3. HTTPS aktif otomatis. File `.htaccess` tidak dipakai di layanan ini dan boleh diabaikan.

### Opsi C: VPS (Nginx)
Salin folder ke `/var/www/krisnadwimitra`, arahkan `root` Nginx ke folder itu, `index index.html;`, lalu pasang SSL dengan Certbot.

## Mengedit konten

- **Teks, kontak, nomor WhatsApp:** buka `index.html` di editor (VS Code atau Notepad++). Cari `info@krisnadwimitra.co.id` dan `6281234567890` lalu ganti dengan data asli. Ganti juga alamat "Jakarta, Indonesia" dengan alamat lengkap.
- **Warna:** ubah variabel di bagian atas `css/style.css` (`--accent`, `--deep`, `--bg2`, dll.).
- **Foto utama:** simpan sebagai `images/hero.jpg`. Foto akan tampil otomatis di hero.
- **Foto lain atau logo:** simpan di `images/`, lalu tambahkan `<img src="images/nama-file.jpg" alt="deskripsi">` di tempat yang diinginkan. Gunakan format WebP atau JPG yang sudah dikompres.
- **Domain berbeda:** ganti `krisnadwimitra.co.id` di `index.html` (canonical dan og:url), `robots.txt`, dan `sitemap.xml`.

## Catatan

- **Formulir kontak** hanya membuka aplikasi email pengunjung (mailto). Untuk menerima pesan langsung di server, gunakan layanan seperti Formspree atau Web3Forms, atau minta developer menambahkan skrip pengirim email.
- **Font** Plus Jakarta Sans dimuat dari Google Fonts. Jika diblokir atau offline, situs memakai font bawaan perangkat. Untuk menghosting font sendiri, unduh dari fonts.google.com dan tambahkan `@font-face` di `style.css`.
- Deskripsi produk dan daftar industri masih bersifat umum. Sesuaikan dengan portofolio sebenarnya dan hindari klaim yang belum bisa dibuktikan.
