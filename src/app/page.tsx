"use client";
import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { listSurat } from "@/lib/db";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    masuk: 0,
    keluar: 0,
    didistribusi: 0,
    disposisi: 0,
    selesai: 0,
    arsip: 0,
  });

  useEffect(() => {
    const all = listSurat();
    setCounts({
      masuk: all.filter((s) => s.direction === "masuk").length,
      keluar: all.filter((s) => s.direction === "keluar").length,
      didistribusi: all.filter((s) => s.status === "distributed").length,
      disposisi: all.filter((s) => s.status === "in_disposition").length,
      selesai: all.filter((s) => s.status === "completed").length,
      arsip: all.filter((s) => s.status === "archived").length,
    });
  }, []);

  const cards = useMemo(
    () => [
      { title: "Surat Masuk", value: counts.masuk },
      { title: "Surat Keluar", value: counts.keluar },
      { title: "Terdistribusi", value: counts.didistribusi },
      { title: "Dalam Disposisi", value: counts.disposisi },
      { title: "Selesai", value: counts.selesai },
      { title: "Arsip", value: counts.arsip },
    ],
    [counts]
  );

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((c) => (
        <Card key={c.title} className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-base">
              {c.title}
              <Badge variant="secondary">{c.value}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Ringkasan {c.title.toLowerCase()} hari ini.</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
