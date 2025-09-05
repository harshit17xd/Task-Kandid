"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCampaigns, fetchLeads } from "@/lib/api";

interface Campaign {
  id: string;
  name: string;
  status: string;
  createdAt: string;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  status: string;
}

export default function DashboardPage() {
  const { data: campaignsData, isLoading: campaignsLoading } = useQuery<Campaign[]>({ queryKey: ["campaigns"], queryFn: fetchCampaigns });
  const { data: leadsData, isLoading: leadsLoading } = useQuery<Lead[]>({ queryKey: ["leads"], queryFn: fetchLeads });

  const totalCampaigns = campaignsData?.length || 0;
  const totalLeads = leadsData?.length || 0;
  const successfulLeads = leadsData?.filter((lead: Lead) => lead.status === "converted").length || 0;
  const responseRate = totalLeads ? Math.round((successfulLeads / totalLeads) * 100) : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-lg border p-4">Total Campaigns: {campaignsLoading ? "Loading..." : totalCampaigns}</div>
      <div className="rounded-lg border p-4">Total Leads: {leadsLoading ? "Loading..." : totalLeads}</div>
      <div className="rounded-lg border p-4">Response Rate: {responseRate}%</div>
      <div className="rounded-lg border p-4">Converted: {successfulLeads}</div>
    </div>
  );
}
