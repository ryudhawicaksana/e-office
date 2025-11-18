"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { listSurat } from "@/lib/db";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const statusLabel: Record<string, string> = {
  draft: "Draft",
  incoming: "Masuk",
  outgoing: "Keluar",
  distributed: "Didistribusi",
  in_disposition: "Disposisi",
  completed: "Selesai",
  archived: "Arsip",
};

export default function SuratList() {
  const [filter, setFilter] = useState<"all" | "masuk" | "keluar">("all");
  const [data, setData] = useState(listSurat());

  useEffect(() => {
    setData(filter === "all" ? listSurat() : listSurat({ direction: filter }));
  }, [filter]);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Surat</h1>
      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
        <TabsList>
          <TabsTrigger value="all">Semua</TabsTrigger>
          <TabsTrigger value="masuk">Masuk</TabsTrigger>
          <TabsTrigger value="keluar">Keluar</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Perihal</TableHead>
              <TableHead>Pengirim</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Status</TableHead>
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
                  <Badge variant="outline">{statusLabel[s.status]}</Badge>
                </TableCell>
                <TableCell>
                  <Link href={`/surat/${s.id}`} className="text-primary underline">Detail</Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}