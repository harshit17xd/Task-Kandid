'use client';

import { useInfiniteQuery, keepPreviousData } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { useLeadsFilter } from "@/lib/store";

type LeadItem = {
  id: string;
  name: string;
  email: string;
  company: string;
  campaignName: string | null;
  campaignId: string | null;
  status: "pending" | "contacted" | "responded" | "converted";
  lastContactAt: string | null;
};

async function fetchLeads({ pageParam, q, status }: { pageParam?: string | null; q: string; status: string | null }) {
  const p = new URLSearchParams();
  p.set("take", "20");
  if (pageParam) p.set("cursor", pageParam);
  if (q) p.set("q", q);
  if (status) p.set("status", status);
  const res = await fetch(`/api/leads?${p.toString()}`);
  if (!res.ok) throw new Error("Failed to fetch leads");
  return (await res.json()) as { items: LeadItem[]; nextCursor: string | null };
}

export default function LeadsPage() {
  const { q, setQ, status, setStatus } = useLeadsFilter();
  const [selected, setSelected] = useState<LeadItem | null>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  const query = useInfiniteQuery({
    queryKey: ["leads", q, status],
    queryFn: ({ pageParam }) => fetchLeads({ pageParam, q, status }),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.nextCursor,
    placeholderData: keepPreviousData,
  });

  // infinite scroll
  useEffect(() => {
    const el = loaderRef.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) query.fetchNextPage();
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [loaderRef.current]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Input placeholder="Search leads (name/email/company)" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="border rounded px-2 py-2 text-sm" value={status ?? ""} onChange={(e) => setStatus(e.target.value || null)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="contacted">Contacted</option>
          <option value="responded">Responded</option>
          <option value="converted">Converted</option>
        </select>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Lead</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Campaign</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Contact</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {query.isLoading && Array.from({ length: 8 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell colSpan={6}><Skeleton className="h-6 w-full" /></TableCell>
              </TableRow>
            ))}
            {query.data?.pages.flatMap((p) => p.items).map((lead) => (
              <TableRow key={lead.id} className="cursor-pointer hover:bg-accent" onClick={() => setSelected(lead)}>
                <TableCell>{lead.name}</TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>{lead.company}</TableCell>
                <TableCell>{lead.campaignName ?? "-"}</TableCell>
                <TableCell><Badge variant="outline">{lead.status}</Badge></TableCell>
                <TableCell>{lead.lastContactAt ? new Date(lead.lastContactAt).toLocaleDateString() : "-"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div ref={loaderRef} className="h-10" />
      </div>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="w-[460px] sm:w-[540px]">
          {!selected ? null : (
            <div className="space-y-3">
              <h2 className="text-xl font-semibold">{selected.name}</h2>
              <div className="text-sm text-muted-foreground">{selected.email} • {selected.company}</div>
              <div className="text-sm">Campaign: <span className="font-medium">{selected.campaignName ?? "—"}</span></div>
              <div className="text-sm">Status: <Badge variant="secondary">{selected.status}</Badge></div>
              <div className="pt-2">
                <button className="border rounded px-3 py-2 text-sm">Contact</button>
                <button className="border rounded px-3 py-2 text-sm ml-2">Update Status</button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
