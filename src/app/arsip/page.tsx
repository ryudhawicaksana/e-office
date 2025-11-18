"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { listSurat } from "@/lib/db";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function Arsip() {
  const [data, setData] = useState(listSurat({ status: "archived" } as any));
  useEffect(() => {
    setData(listSurat({ status: "archived" } as any));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Arsip Disposisi</h1>
      <p className="text-sm text-muted-foreground">Riwayat disposisi tersimpan sebagai arsip digital, dapat ditinjau kapan saja.</p>
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Perihal</TableHead>
              <TableHead>Pengirim</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-mono text-xs">{s.nomor}</TableCell>
                <TableCell className="font-medium">{s.perihal}</TableCell>
                <TableCell>{s.pengirim}</TableCell>
                <TableCell>{new Date(s.tanggal).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Link href={`/surat/${s.id}`} className="text-primary underline">Detail</Link>
                </TableCell>
              </TableRow>
            ))}
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-sm text-muted-foreground">Belum ada arsip.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}