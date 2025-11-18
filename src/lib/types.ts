export type Unit = {
  id: string;
  name: string;
};

export type DispositionAction = "teruskan" | "tindak_lanjut" | "selesai";

export type DispositionStep = {
  unitId: string;
  note?: string;
  action?: DispositionAction;
  date: string; // ISO
};

export type SuratStatus =
  | "draft"
  | "incoming"
  | "outgoing"
  | "distributed"
  | "in_disposition"
  | "completed"
  | "archived";

export type Surat = {
  id: string;
  nomor: string;
  perihal: string;
  tanggal: string; // ISO
  pengirim: string;
  direction: "masuk" | "keluar";
  penerima: string[]; // unit IDs
  status: SuratStatus;
  disposisi: DispositionStep[];
};