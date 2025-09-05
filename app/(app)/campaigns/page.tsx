'use client';

import { useQuery } from "@tanstack/react-query";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

type Campaign = {
  id: string;
  name: string;
  status: "draft" | "active" | "paused" | "completed";
  totalLeads: number;
  successfulLeads: number;
  responseRate: number;
  createdAt: string;
};

async function fetchCampaigns() {
  const r = await fetch("/api/campaigns");
  if (!r.ok) throw new Error("failed");
  return (await r.json()) as { items: Campaign[] };
}

export default function CampaignsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["campaigns"], queryFn: fetchCampaigns });

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border p-4">Active</div>
        <div className="rounded-lg border p-4">Paused</div>
        <div className="rounded-lg border p-4">Completed</div>
        <div className="rounded-lg border p-4">Avg. Response</div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Total Leads</TableHead>
              <TableHead>Successful</TableHead>
              <TableHead>Response Rate</TableHead>
              <TableHead>Created</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={7}>Loading...</TableCell></TableRow>}
            {data?.items?.map((c) => (
              <TableRow key={c.id}>
                <TableCell>{c.name}</TableCell>
                <TableCell><Badge variant="outline">{c.status}</Badge></TableCell>
                <TableCell>{c.totalLeads}</TableCell>
                <TableCell>{c.successfulLeads}</TableCell>
                <TableCell className="w-56">
                  <div className="flex items-center gap-2">
                    <Progress value={c.responseRate} className="w-40" />
                    <span className="text-sm">{c.responseRate}%</span>
                  </div>
                </TableCell>
                <TableCell>{new Date(c.createdAt).toLocaleDateString()}</TableCell>
                <TableCell className="text-sm">
                  <button className="border rounded px-2 py-1 mr-2">Edit</button>
                  <button className="border rounded px-2 py-1 mr-2">Pause/Resume</button>
                  <button className="border rounded px-2 py-1">Delete</button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
