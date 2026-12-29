# Buat src/peserta.json dari CSV Google Form. Hanya nama, prodi, bidang yang boleh keluar.
# Jalankan: python scripts/buat-peserta.py "file.csv"
import csv, json, sys
from datetime import datetime

PRODI = {  # variasi penulisan -> nama resmi
    "s1 pendidikan ips": "Pendidikan Ilmu Pengetahuan Sosial",
    "bsa": "Bahasa dan Sastra Arab",
    "ti": "Teknik Informatika",
    "pgmi": "PGMI",
    "hukum keluarga islam (ahwal syakhsiyyah)": "Hukum Keluarga Islam",
    "hukum ekonomi syari'ah": "Hukum Ekonomi Syariah",
}

def rapi(s):
    return " ".join(w if w.lower() == "dan" else w.capitalize() for w in s.split())

def prodi(s):
    k = " ".join(s.lower().split())
    if "qur" in k:
        return "Ilmu Al-Qur'an dan Tafsir"
    return PRODI.get(k) or rapi(k)

def bidang(s):
    return rapi(s).replace("Ig,", "IG,").replace("Tiktok", "TikTok").replace("Obs/vmix/resolum", "OBS/vMix/Resolume")

with open(sys.argv[1], encoding="utf-8") as f:
    rows = sorted(csv.DictReader(f), key=lambda r: datetime.strptime(r["Cap waktu"], "%d/%m/%Y %H:%M:%S"))
unik = {r["Email"].strip().lower(): r for r in rows}  # kiriman terbaru menimpa yang lama
out = sorted(
    ({"nama": rapi(r["Nama Lengkap"]), "prodi": prodi(r["Program Studi"]), "bidang": bidang(r["Minat dan Bakat"])} for r in unik.values()),
    key=lambda p: p["nama"],
)
assert len({p["nama"] for p in out}) == len(out), "masih ada nama dobel (email berbeda), cek CSV"
with open("src/peserta.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(f"{len(rows)} kiriman -> {len(out)} peserta")
