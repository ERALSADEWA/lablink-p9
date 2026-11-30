export default function KartuAlat({ alat, sudahDipilih, onTogglePilih }) {
  const habis = alat.stok === 0;

  return (
    <article
      className={`kartu-alat ${habis ? "kartu-habis" : ""} ${sudahDipilih ? "kartu-terpilih" : ""}`}
    >
      <div className="kartu-atas">
        <span className="kode-alat">{alat.kode}</span>
        {habis ? (
          <span className="badge badge-habis">Dipinjam Penuh</span>
        ) : (
          <span className="badge badge-tersedia">Stok: {alat.stok}</span>
        )}
      </div>

      <h2 className="kartu-nama">{alat.nama}</h2>
      <p className="kartu-meta">
        <span>{alat.kategori}</span>
        <span className="dot-sep" aria-hidden="true">•</span>
        <span>{alat.lab}</span>
      </p>

      <p className="kartu-spek">{alat.spesifikasi}</p>
      <p className="kartu-kondisi">{alat.kondisi}</p>

      <div className="kartu-aksi">
        <button
          type="button"
          className={`tombol-pilih ${sudahDipilih ? "terpilih" : ""}`}
          disabled={habis}
          onClick={() => onTogglePilih(alat)}
        >
          {habis
            ? "Stok Habis"
            : sudahDipilih
              ? "✓ Terpilih — Batalkan"
              : "+ Pilih untuk Dipinjam"}
        </button>
      </div>
    </article>
  );
}
