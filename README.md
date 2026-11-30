# LabLink Neon — Katalog Alat Laboratorium ITTS (PT M9)

Implementasi halaman **Katalog Alat** dari wireframe Tugas 1 **LabLink** ke dalam aplikasi **Vite + React** bertema **Neon Cyber UI** untuk tugas **PT M9 (`CPMK082-2`)**.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Pohon Komponen React

1. **`App`** (`src/App.jsx`) — Menyimpan state terpusat (`kata`, `filter`, `kategoriAktif`, `daftarPinjam`) dengan pola *Lifting State Up*, menghitung daftar tersaring dan statistik stok sebagai *derived state*, menyinkronkan `document.title` lewat `useEffect`, serta merender daftar `KartuAlat` dengan `key={alat.id}`.
2. **`SidebarNav`** (`src/components/SidebarNav.jsx`) — Menerima props `jumlahPinjam`, `totalTersedia`, dan `totalAlat`, serta mengelola state lokal `menuTerbuka` untuk toggle menu responsif di layar kecil.
3. **`BilahFilter`** (`src/components/BilahFilter.jsx`) — Menerima props `kata`, `onUbahKata`, `filter`, `onUbahFilter`, `kategoriAktif`, `onUbahKategori`, `daftarKategori`, dan `jumlahTampil` untuk pencarian *controlled input*, filter status (`aria-pressed`), dan chip kategori.
4. **`KartuAlat`** (`src/components/KartuAlat.jsx`) — Menerima props hanya-baca `alat`, `sudahDipilih`, dan `onTogglePilih` untuk menampilkan detail perangkat, badge ketersediaan (*conditional rendering*), dan tombol pilih.
5. **`PanelPinjam`** (`src/components/PanelPinjam.jsx`) — Menerima props `daftarPinjam`, `onUbahJumlah`, `onHapusItem`, dan `onReset`, serta mengelola state lokal `namaPeminjam`, `nim`, `setujuSK`, dan `tiketAktif` untuk menerbitkan resi digital `#LL-xxx`.
