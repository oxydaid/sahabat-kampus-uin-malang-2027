import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, MessageCircle, PartyPopper } from "lucide-react";

import uinLogo from "../Assests/uin.png";
import humasLogo from "../Assests/humas.png";
import Peserta from "./Peserta.jsx";

// GANTI href "#" grup WhatsApp dengan link undangan
const LINKS = [
  {
    title: "Daftar Peserta Lolos",
    description: "Buka pengumuman",
    href: "#/peserta",
    icon: FileText,
  },
  {
    title: "Gabung Grup WhatsApp",
    description: "Khusus peserta yang lolos",
    href: "https://chat.whatsapp.com/Li3lIH6CPm1DsobDgVvOz4",
    icon: MessageCircle,
  },
];

const BIDANG = [
  "Content Creator",
  "Reporter News",
  "Fotografer",
  "Kameramen",
  "Editor Web",
  "Host Podcast",
  "Desain Grafis",
  "Operator Drone",
  "Admin Medsos",
];

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  if (hash === "#/peserta") return <Peserta />;

  return (
    <>
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${-((i * 1.3) % 11)}s`,
              animationDuration: `${9 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <main>
        <div className="logos">
          <img src={uinLogo} alt="Logo UIN Maulana Malik Ibrahim Malang" />
          <img src={humasLogo} alt="Logo HUMAS UIN Malang" />
        </div>

        <p className="badge">
          <PartyPopper aria-hidden="true" /> Pengumuman Resmi
        </p>
        <h1>
          SELAMAT,
          <br />
          KAMU LOLOS!<small>SAHABAT KAMPUS 2027</small>
        </h1>
        <p className="org">HUMAS UIN Maulana Malik Ibrahim Malang</p>

        <section className="card">
          <p className="lead">
            Cek namamu di daftar peserta lolos, lalu gabung ke grup WhatsApp.
          </p>
          <nav aria-label="Tautan pengumuman">
            {LINKS.map(({ title, description, href, icon: Icon }) => (
              <a
                key={title}
                href={href}
                {...(!href.startsWith("#/") && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <Icon className="icon" aria-hidden="true" />
                <span className="text">
                  <b>{title}</b>
                  <span>{description}</span>
                </span>
                <ArrowUpRight className="arrow" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </section>

        <ul aria-label="Bidang Sahabat Kampus">
          {BIDANG.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <footer>uinmlg &bull; www.uin-malang.ac.id</footer>
      </main>
    </>
  );
}
