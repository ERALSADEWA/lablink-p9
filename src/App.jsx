import { useState, useEffect } from "react";
import { DAFTAR_ALAT_LAB, DAFTAR_KATEGORI } from "./data/alatLab";
import SidebarNav from "./components/SidebarNav";
import BilahFilter from "./components/BilahFilter";
import KartuAlat from "./components/KartuAlat";
import PanelPinjam from "./components/PanelPinjam";
import "./App.css";

export default function App() {
  const [kata, setKata] = useState("");
  const [filter, setFilter] = useState("semua");
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [daftarPinjam, setDaftarPinjam] = useState([]);

  useEffect(() => {
    document.title =
      daftarPinjam.length > 0
        ? `(${daftarPinjam.length}) Katalog Alat — LabLink ITTS`
        : "Katalog Alat — LabLink ITTS";
  }, [daftarPinjam.length]);

  const totalTersedia = DAFTAR_ALAT_LAB.filter((a) => a.stok > 0).length;
  const totalUnitStok = DAFTAR_ALAT_LAB.reduce((acc, a) => acc + a.stok, 0);

  const kataBersih = kata.trim().toLowerCase();
  const hasilFilter = DAFTAR_ALAT_LAB.filter((alat) => {
    const cocokKategori =
      kategoriAktif === "Semua" || alat.kategori === kategoriAktif;
    if (!cocokKategori) return false;

    const cocokKata =
      !kataBersih ||
      alat.nama.toLowerCase().includes(kataBersih) ||
      alat.kode.toLowerCase().includes(kataBersih) ||
      alat.lab.toLowerCase().includes(kataBersih) ||
      alat.spesifikasi.toLowerCase().includes(kataBersih);
    if (!cocokKata) return false;

    if (filter === "tersedia") return alat.stok > 0;
    if (filter === "habis") return alat.stok === 0;
    return true;
  });

  function togglePilihAlat(alat) {
    setDaftarPinjam((prev) => {
      const sudahAda = prev.some((item) => item.id === alat.id);
      if (sudahAda) {
        return prev.filter((item) => item.id !== alat.id);
      }
      return [...prev, { ...alat, jumlah: 1 }];
    });
  }

  function ubahJumlahPinjam(id, delta) {
    setDaftarPinjam((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const jumlahBaru = Math.min(item.stok, Math.max(1, item.jumlah + delta));
        return { ...item, jumlah: jumlahBaru };
      })
    );
  }

  function hapusItemPinjam(id) {
    setDaftarPinjam((prev) => prev.filter((item) => item.id !== id));
  }

  function resetDaftarPinjam() {
    setDaftarPinjam([]);
  }

  function resetSemuaFilter() {
    setKata("");
    setFilter("semua");
    setKategoriAktif("Semua");
  }

  return (
    <div className="layout-utama">
      <SidebarNav
        jumlahPinjam={daftarPinjam.length}
        totalTersedia={totalTersedia}
        totalAlat={DAFTAR_ALAT_LAB.length}
      />

      <main id="katalog" className="konten-utama">
        <header className="kepala-halaman">
          <div className="kepala-kiri">
            <p className="label-modul">LABLINK ITTS // PT M9 REACT + VITE</p>
            <h1>Katalog Alat Laboratorium</h1>
            <p className="deskripsi-halaman">
              Pantau stok perangkat praktikum secara real-time dan ajukan peminjaman dengan resi digital instan.
            </p>
          </div>

          <div className="ringkasan-stat" aria-label="Ringkasan stok laboratorium">
            <div className="stat-box">
              <span className="stat-label">Jenis Alat</span>
              <strong className="stat-angka cyan">{DAFTAR_ALAT_LAB.length}</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Siap Pinjam</span>
              <strong className="stat-angka emerald">{totalTersedia}</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Total Unit</span>
              <strong className="stat-angka violet">{totalUnitStok}</strong>
            </div>
          </div>
        </header>

        <div className="grid-kerja">
          <div className="kolom-katalog">
            <BilahFilter
              kata={kata}
              onUbahKata={setKata}
              filter={filter}
              onUbahFilter={setFilter}
              kategoriAktif={kategoriAktif}
              onUbahKategori={setKategoriAktif}
              daftarKategori={DAFTAR_KATEGORI}
              jumlahTampil={hasilFilter.length}
            />

            {hasilFilter.length > 0 ? (
              <div className="grid-kartu">
                {hasilFilter.map((alat) => (
                  <KartuAlat
                    key={alat.id}
                    alat={alat}
                    sudahDipilih={daftarPinjam.some((item) => item.id === alat.id)}
                    onTogglePilih={togglePilihAlat}
                  />
                ))}
              </div>
            ) : (
              <div className="pesan-kosong">
                <p>Tidak ada alat laboratorium yang cocok dengan pencarian atau filter aktif.</p>
                <button
                  type="button"
                  className="tombol-reset-cari"
                  onClick={resetSemuaFilter}
                >
                  Reset Pencarian &amp; Filter
                </button>
              </div>
            )}
          </div>

          <PanelPinjam
            daftarPinjam={daftarPinjam}
            onUbahJumlah={ubahJumlahPinjam}
            onHapusItem={hapusItemPinjam}
            onReset={resetDaftarPinjam}
          />
        </div>
      </main>
    </div>
  );
}
