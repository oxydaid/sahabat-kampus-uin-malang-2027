import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import peserta from "./peserta.json";

export default function Peserta() {
  const [cari, setCari] = useState("");
  const q = cari.trim().toLowerCase();
  const hasil = peserta.filter((p) => `${p.nama} ${p.prodi} ${p.bidang}`.toLowerCase().includes(q));

  return (
    <main>
      <a className="back" href="#/">
        <ArrowLeft aria-hidden="true" /> Kembali
      </a>
      <h2>Daftar Peserta Lolos</h2>
      <p className="org">Sahabat Kampus 2027</p>

      <section className="card">
        <input
          type="search"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari nama, prodi, atau bidang"
          aria-label="Cari peserta"
        />
        <p className="count" role="status">
          {hasil.length} peserta
        </p>
        <ol className="peserta">
          {hasil.map((p) => (
            <li key={p.nama}>
              <b>{p.nama}</b>
              <span>
                {p.prodi} &bull; {p.bidang}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
