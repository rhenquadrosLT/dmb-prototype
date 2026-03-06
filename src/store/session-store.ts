"use client";

import { create } from "zustand";

import { Role } from "@/types/domain";

interface SessionState {
  role: Role;
  setRole: (role: Role) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  role: "brand_corporate",
  setRole: (role) => set({ role })
}));
