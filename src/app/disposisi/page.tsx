"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { listSurat } from "@/lib/db";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function Disposisi() {
  const [data, setData] = useState(listSurat({ status: "in_disposition" } as any));
  useEffect(() => {
    setData(listSurat({ status: "in_disposition" } as any));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Alur Disposisi</h1>
      <p className="text-sm text-muted-foreground">Kelola surat yang sedang dalam proses disposisi.</p>
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Perihal</TableHead>
              <TableHead>Unit Terakhir</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((s) => {
              const last = s.disposisi[s.disposisi.length - 1];
              return (
                <TableRow key={s.id}>
                  <TableCell className="font-mono text-xs">{s.nomor}</TableCell>
                  <TableCell className="font-medium">{s.perihal}</TableCell>
                  <TableCell>{last?.unitId ?? "-"}</TableCell>
                  <TableCell><Badge variant="outline">Disposisi</Badge></TableCell>
                  <TableCell>
                    <Link href={`/surat/${s.id}`} className="text-primary underline">Lihat & Tindak</Link>
                  </TableCell>
                </TableRow>
              );
            })}
            {data.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-sm text-muted-foreground">Tidak ada surat dalam disposisi.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}