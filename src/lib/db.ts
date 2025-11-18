"use client";
import { Surat, Unit, DispositionStep } from "./types";

const KEY = "eoffice-data-v1";

type Store = {
  units: Unit[];
  surat: Surat[];
};

function nowISO() {
  return new Date().toISOString();
}

function seed(): Store {
  const units: Unit[] = [
    { id: "sekretariat", name: "Sekretariat" },
    { id: "keuangan", name: "Keuangan" },
    { id: "sdm", name: "SDM" },
    { id: "umum", name: "Umum" },
  ];

  const surat: Surat[] = [
    {
      id: "S-001",
      nomor: "001/INT/2025",
      perihal: "Undangan Rapat Anggaran",
      tanggal: new Date().toISOString(),
      pengirim: "Sekretariat",
      direction: "masuk",
      penerima: ["keuangan"],
      status: "incoming",
      disposisi: [],
    },
    {
      id: "S-002",
      nomor: "002/EXT/2025",
      perihal: "Permohonan Data SDM",
      tanggal: new Date().toISOString(),
      pengirim: "Instansi X",
      direction: "masuk",
      penerima: ["sdm"],
      status: "distributed",
      disposisi: [
        { unitId: "sekretariat", date: nowISO(), note: "Mohon ditindaklanjuti" },
        { unitId: "sdm", date: nowISO(), action: "tindak_lanjut" },
      ],
    },
    {
      id: "S-003",
      nomor: "003/INT/2025",
      perihal: "Surat Tugas Pelatihan",
      tanggal: new Date().toISOString(),
      pengirim: "SDM",
      direction: "keluar",
      penerima: ["umum"],
      status: "outgoing",
      disposisi: [],
    },
  ];

  return { units, surat };
}

function read(): Store {
  if (typeof window === "undefined") return { units: [], surat: [] };
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const seeded = seed();
    localStorage.setItem(KEY, JSON.stringify(seeded));
    return seeded;
  }
  try {
    return JSON.parse(raw) as Store;
  } catch {
    const seeded = seed();
    localStorage.setItem(KEY, JSON.stringify(seeded));
    return seeded;
  }
}

function write(store: Store) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(store));
}

export function listUnits(): Unit[] {
  return read().units;
}

export function listSurat(filter?: Partial<{ direction: "masuk" | "keluar"; status: string }>): Surat[] {
  let data = read().surat;
  if (filter?.direction) data = data.filter((s) => s.direction === filter.direction);
  if (filter?.status) data = data.filter((s) => s.status === filter.status);
  return data.sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}

export function getSurat(id: string): Surat | undefined {
  return read().surat.find((s) => s.id === id);
}

export function addSurat(payload: Omit<Surat, "id" | "status" | "disposisi"> & { id?: string }): Surat {
  const store = read();
  const id = payload.id ?? `S-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const surat: Surat = {
    id,
    nomor: payload.nomor,
    perihal: payload.perihal,
    tanggal: payload.tanggal,
    pengirim: payload.pengirim,
    direction: payload.direction,
    penerima: payload.penerima,
    status: payload.direction === "masuk" ? "incoming" : "outgoing",
    disposisi: [],
  };
  store.surat.push(surat);
  write(store);
  return surat;
}

export function setPenerima(id: string, penerima: string[]) {
  const store = read();
  const s = store.surat.find((x) => x.id === id);
  if (!s) return;
  s.penerima = penerima;
  if (s.status === "incoming") s.status = "distributed";
  write(store);
}

export function addDisposisi(id: string, step: Omit<DispositionStep, "date"> & { date?: string }) {
  const store = read();
  const s = store.surat.find((x) => x.id === id);
  if (!s) return;
  s.disposisi.push({ ...step, date: step.date ?? nowISO() });
  s.status = "in_disposition";
  write(store);
}

export function tindakLanjut(id: string, note?: string) {
  const store = read();
  const s = store.surat.find((x) => x.id === id);
  if (!s) return;
  s.disposisi.push({ unitId: s.penerima[0] ?? "", note, action: "tindak_lanjut", date: nowISO() });
  s.status = "completed";
  write(store);
}

export function arsipkan(id: string) {
  const store = read();
  const s = store.surat.find((x) => x.id === id);
  if (!s) return;
  s.status = "archived";
  write(store);
}