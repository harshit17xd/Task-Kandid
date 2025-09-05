'use client';

import { create } from "zustand";

type SidebarState = { collapsed: boolean; toggle: () => void };
export const useSidebar = create<SidebarState>((set) => ({
  collapsed: false,
  toggle: () => set((s) => ({ collapsed: !s.collapsed })),
}));

type LeadsFilterState = {
  q: string;
  status: string | null;
  setQ: (q: string) => void;
  setStatus: (s: string | null) => void;
};
export const useLeadsFilter = create<LeadsFilterState>((set) => ({
  q: "",
  status: null,
  setQ: (q) => set({ q }),
  setStatus: (status) => set({ status }),
}));
