"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getSurat, listUnits, setPenerima, addDisposisi, tindakLanjut, arsipkan } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function SuratDetail() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);
  const [surat, setSurat] = useState(getSurat(id));
  const [units] = useState(listUnits());
  const [penerima, setPenerimaState] = useState<string[]>(surat?.penerima ?? []);
  const [note, setNote] = useState("");

  useEffect(() => {
    setSurat(getSurat(id));
  }, [id]);

  const unitMap = useMemo(() => Object.fromEntries(units.map((u) => [u.id, u.name])), [units]);

  if (!surat) {
    return <p className="text-sm text-muted-foreground">Surat tidak ditemukan.</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Detail Surat</h1>
        <Badge variant="outline" className="capitalize">{surat.status.replaceAll("_", " ")}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="font-mono text-sm">{surat.nomor}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-1">
            <Label>Perihal</Label>
            <p className="font-medium">{surat.perihal}</p>
          </div>
          <div className="grid gap-1">
            <Label>Pengirim</Label>
            <p>{surat.pengirim}</p>
          </div>
          <div className="grid gap-1">
            <Label>Penerima/Distribusi</Label>
            <div className="flex flex-wrap gap-2">
              {penerima.map((u) => (
                <Badge key={u} variant="secondary">{unitMap[u] ?? u}</Badge>
              ))}
            </div>
            <Select onValueChange={(val) => setPenerimaState((prev) => Array.from(new Set([...prev, val])))}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Tambah penerima" />
              </SelectTrigger>
              <SelectContent>
                {units.map((u) => (
                  <SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-2 pt-2">
              <Button
                variant="default"
                onClick={() => {
                  setPenerima(surat.id, penerima);
                  setSurat(getSurat(id));
                  toast.success("Penerima diperbarui & didistribusikan");
                }}
              >
                Simpan Distribusi
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setPenerimaState([]);
                }}
              >
                Reset
              </Button>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Disposisi</Label>
            <Textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Catatan disposisi atau tindak lanjut" />
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  const unitId = penerima[0] ?? units[0]?.id;
                  if (!unitId) return;
                  addDisposisi(surat.id, { unitId, note });
                  setNote("");
                  setSurat(getSurat(id));
                  toast.success("Disposisi ditambahkan");
                }}
              >
                Tambah Disposisi
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  tindakLanjut(surat.id, note);
                  setNote("");
                  setSurat(getSurat(id));
                  toast.success("Tindak lanjut dicatat");
                }}
              >
                Catat Tindak Lanjut
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  arsipkan(surat.id);
                  setSurat(getSurat(id));
                  toast.success("Surat diarsipkan");
                }}
              >
                Arsipkan
              </Button>
              <Button variant="ghost" onClick={() => router.push("/surat")}>Kembali</Button>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Riwayat Disposisi</Label>
            <ul className="space-y-2">
              {surat.disposisi.map((d, i) => (
                <li key={i} className="rounded-md border p-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{unitMap[d.unitId] ?? d.unitId}</span>
                    <span className="text-xs text-muted-foreground">{new Date(d.date).toLocaleString()}</span>
                  </div>
                  {d.note && <p className="text-muted-foreground">{d.note}</p>}
                  {d.action && <Badge className="mt-1" variant="outline">{d.action}</Badge>}
                </li>
              ))}
              {surat.disposisi.length === 0 && (
                <li className="text-sm text-muted-foreground">Belum ada disposisi.</li>
              )}
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}