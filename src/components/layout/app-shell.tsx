"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Mail, FileText, Workflow, Archive, LayoutDashboard } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/surat", label: "Surat", icon: Mail },
  { href: "/disposisi", label: "Disposisi", icon: Workflow },
  { href: "/arsip", label: "Arsip", icon: Archive },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <FileText className="h-5 w-5" />
            <span>E‑Office</span>
          </Link>

          <nav className="hidden gap-1 md:flex">
            {nav.map(({ href, label }) => (
              <Link key={href} href={href}>
                <Button variant={pathname === href ? "default" : "ghost"} className="">
                  {label}
                </Button>
              </Link>
            ))}
          </nav>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle>Navigasi</SheetTitle>
              </SheetHeader>
              <div className="mt-4 grid gap-2">
                {nav.map(({ href, label, icon: Icon }) => (
                  <Link key={href} href={href} className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-muted">
                    <Icon className="h-4 w-4" />
                    <span className={pathname === href ? "font-semibold" : ""}>{label}</span>
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        {children}
      </main>

      <footer className="sticky bottom-0 z-40 border-t bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-4 px-4">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center justify-center gap-1 py-2">
              <Icon className="h-5 w-5" />
              <span className="text-xs">{label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}