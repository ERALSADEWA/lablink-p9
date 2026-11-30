const OPSI_STATUS = [
  { nilai: "semua", label: "Semua Status" },
  { nilai: "tersedia", label: "Tersedia" },
  { nilai: "habis", label: "Dipinjam Penuh" },
];

export default function BilahFilter({
  kata,
  onUbahKata,
  filter,
  onUbahFilter,
  kategoriAktif,
  onUbahKategori,
  daftarKategori,
  jumlahTampil,
}) {
  return (
    <section className="bilah-filter" aria-label="Pencarian dan filter katalog">
      <div className="search-wrap">
        <label htmlFor="cari-alat" className="sr-only">
          Cari nama alat, kode, spesifikasi, atau laboratorium
        </label>
        <input
          id="cari-alat"
          type="search"
          className="input-cari"
          value={kata}
          onChange={(e) => onUbahKata(e.target.value)}
          placeholder="Cari alat, kode, atau lab (mis. Raspberry Pi, MikroTik, ESP32)..."
        />
        {kata && (
          <button
            type="button"
            className="tombol-bersihkan"
            aria-label="Bersihkan kata pencarian"
            onClick={() => onUbahKata("")}
          >
            Bersihkan
          </button>
        )}
      </div>

      <div className="filter-baris">
        <div className="filter-grup" role="group" aria-label="Filter ketersediaan alat">
          {OPSI_STATUS.map((opsi) => (
            <button
              key={opsi.nilai}
              type="button"
              className="tombol-filter"
              aria-pressed={filter === opsi.nilai}
              onClick={() => onUbahFilter(opsi.nilai)}
            >
              {opsi.label}
            </button>
          ))}
        </div>

        <p className="jumlah-hasil" aria-live="polite">
          Menampilkan <strong>{jumlahTampil}</strong> alat
        </p>
      </div>

      <div className="kategori-baris" role="group" aria-label="Filter kategori perangkat">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            className="chip-kategori"
            aria-pressed={kategoriAktif === kategori}
            onClick={() => onUbahKategori(kategori)}
          >
            {kategori}
          </button>
        ))}
      </div>
    </section>
  );
}
