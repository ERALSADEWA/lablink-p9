import { useState } from "react";

export default function SidebarNav({ jumlahPinjam, totalTersedia, totalAlat }) {
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  return (
    <aside className="sidebar" aria-label="Navigasi utama LabLink">
      <div className="sidebar-header">
        <div className="brand">
          <span className="brand-badge" aria-hidden="true">
            LL
          </span>
          <div>
            <p className="brand-title">LabLink</p>
            <p className="brand-sub">ITTS Lab Portal</p>
          </div>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuTerbuka}
          aria-controls="nav-links"
          onClick={() => setMenuTerbuka((terbuka) => !terbuka)}
        >
          {menuTerbuka ? "Tutup" : "Menu"}
        </button>
      </div>

      <nav id="nav-links" className={`nav-links ${menuTerbuka ? "terbuka" : ""}`}>
        <p className="nav-section-label">Menu Utama</p>
        <a href="#katalog" className="nav-item aktif" aria-current="page">
          <span>Katalog Alat</span>
          <span className="nav-count">{totalAlat}</span>
        </a>
        <a href="#daftar-pinjam" className="nav-item">
          <span>Daftar Pinjam</span>
          {jumlahPinjam > 0 && <span className="nav-pill">{jumlahPinjam}</span>}
        </a>

        <div className="nav-status-card">
          <div className="status-live">
            <span className="pulse-dot" aria-hidden="true" />
            <span>Sistem Lab Online</span>
          </div>
          <p className="status-detail">
            <strong>{totalTersedia}</strong> dari {totalAlat} jenis alat siap dipinjam.
          </p>
          <p className="status-semester">Semester Ganjil 2026/2027</p>
        </div>
      </nav>
    </aside>
  );
}
