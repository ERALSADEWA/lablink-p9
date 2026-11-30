import { useState } from "react";

export default function PanelPinjam({
  daftarPinjam,
  onUbahJumlah,
  onHapusItem,
  onReset,
}) {
  const [namaPeminjam, setNamaPeminjam] = useState("");
  const [nim, setNim] = useState("");
  const [setujuSK, setSetujuSK] = useState(false);
  const [tiketAktif, setTiketAktif] = useState(null);

  const totalUnit = daftarPinjam.reduce((acc, item) => acc + item.jumlah, 0);
  const formValid =
    daftarPinjam.length > 0 &&
    namaPeminjam.trim().length > 0 &&
    nim.trim().length > 0 &&
    setujuSK;

  function ajukanPeminjaman(event) {
    event.preventDefault();
    if (!formValid) return;

    const nomorAcak = String(Math.floor(100 + Math.random() * 900));
    setTiketAktif({
      kode: `#LL-${nomorAcak}`,
      nama: namaPeminjam.trim(),
      nim: nim.trim(),
      totalUnit,
      itemRingkas: daftarPinjam.map((item) => ({
        id: item.id,
        nama: item.nama,
        jumlah: item.jumlah,
      })),
    });

    setNamaPeminjam("");
    setNim("");
    setSetujuSK(false);
    onReset();
  }

  return (
    <aside
      id="daftar-pinjam"
      className="panel-pinjam"
      aria-label="Panel pengajuan peminjaman"
    >
      <div className="panel-kepala">
        <h2>Daftar Pinjam</h2>
        <span className="panel-total">{totalUnit} unit</span>
      </div>

      {tiketAktif && (
        <div className="resi-digital" role="status">
          <div className="resi-atas">
            <span className="resi-label">RESI DIGITAL</span>
            <strong className="resi-kode">{tiketAktif.kode}</strong>
          </div>
          <p className="resi-peminjam">
            {tiketAktif.nama} ({tiketAktif.nim})
          </p>
          <ul className="resi-daftar">
            {tiketAktif.itemRingkas.map((it) => (
              <li key={it.id}>
                <span>{it.nama}</span>
                <strong>{it.jumlah}x</strong>
              </li>
            ))}
          </ul>
          <p className="resi-catatan">
            Tunjukkan kode ini ke asisten lab saat pengambilan alat.
          </p>
        </div>
      )}

      {daftarPinjam.length === 0 ? (
        <div className="panel-kosong">
          <p>
            Belum ada alat dipilih. Klik <strong>+ Pilih untuk Dipinjam</strong>{" "}
            pada kartu alat untuk mulai mengajukan peminjaman.
          </p>
        </div>
      ) : (
        <form onSubmit={ajukanPeminjaman} className="form-pinjam">
          <ul className="daftar-item-pinjam">
            {daftarPinjam.map((item) => (
              <li key={item.id} className="item-pinjam">
                <div className="item-info">
                  <p className="item-nama">{item.nama}</p>
                  <p className="item-kode">
                    {item.kode} &middot; Maks {item.stok} unit
                  </p>
                </div>

                <div className="item-kontrol">
                  <button
                    type="button"
                    aria-label={`Kurangi jumlah ${item.nama}`}
                    disabled={item.jumlah <= 1}
                    onClick={() => onUbahJumlah(item.id, -1)}
                  >
                    −
                  </button>
                  <output>{item.jumlah}</output>
                  <button
                    type="button"
                    aria-label={`Tambah jumlah ${item.nama}`}
                    disabled={item.jumlah >= item.stok}
                    onClick={() => onUbahJumlah(item.id, 1)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="tombol-hapus"
                    aria-label={`Hapus ${item.nama}`}
                    onClick={() => onHapusItem(item.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="field-identitas">
            <div className="field-grup">
              <label htmlFor="nama-peminjam">Nama Mahasiswa</label>
              <input
                id="nama-peminjam"
                type="text"
                value={namaPeminjam}
                onChange={(e) => setNamaPeminjam(e.target.value)}
                placeholder="Contoh: Eral Shabya"
              />
            </div>

            <div className="field-grup">
              <label htmlFor="nim-peminjam">NIM</label>
              <input
                id="nim-peminjam"
                type="text"
                value={nim}
                onChange={(e) => setNim(e.target.value)}
                placeholder="Contoh: 202401001"
              />
            </div>
          </div>

          <label className="ceklis-sk">
            <input
              type="checkbox"
              checked={setujuSK}
              onChange={(e) => setSetujuSK(e.target.checked)}
            />
            <span>
              Saya bertanggung jawab atas kelengkapan alat &amp; mengembalikan
              tepat waktu.
            </span>
          </label>

          <button type="submit" className="tombol-ajukan" disabled={!formValid}>
            Ajukan Peminjaman ({totalUnit} unit)
          </button>
        </form>
      )}
    </aside>
  );
}
