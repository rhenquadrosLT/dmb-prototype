"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import { Template, Zone } from "@/types/domain";

interface BuilderState {
  templateDraft: Template | null;
  selectedZoneId: string | null;
  unavailableItemIds: string[];
  daypart: string;
  previewPulseKey: number;
  mobilePane: "editor" | "preview";
  setTemplateDraft: (template: Template) => void;
  updateTemplateMeta: (update: Partial<Template>) => void;
  updateZone: (zoneId: string, update: Partial<Zone>) => void;
  updateZoneStyle: (zoneId: string, styleUpdate: Partial<Zone["style"]>) => void;
  setSelectedZoneId: (zoneId: string | null) => void;
  setUnavailableItemIds: (itemIds: string[]) => void;
  setDaypart: (daypart: string) => void;
  triggerPreviewPulse: () => void;
  setMobilePane: (pane: "editor" | "preview") => void;
}

export const useBuilderStore = create<BuilderState>()(
  persist(
    (set) => ({
      templateDraft: null,
      selectedZoneId: null,
      unavailableItemIds: [],
      daypart: "Breakfast",
      previewPulseKey: 0,
      mobilePane: "editor",
      setTemplateDraft: (template) =>
        set(() => ({
          templateDraft: structuredClone(template),
          selectedZoneId: template.zones[0]?.id ?? null
        })),
      updateTemplateMeta: (update) =>
        set((state) => {
          if (!state.templateDraft) {
            return state;
          }

          return {
            templateDraft: { ...state.templateDraft, ...update },
            previewPulseKey: state.previewPulseKey + 1
          };
        }),
      updateZone: (zoneId, update) =>
        set((state) => {
          if (!state.templateDraft) {
            return state;
          }

          return {
            templateDraft: {
              ...state.templateDraft,
              zones: state.templateDraft.zones.map((zone) =>
                zone.id === zoneId ? { ...zone, ...update } : zone
              )
            },
            previewPulseKey: state.previewPulseKey + 1
          };
        }),
      updateZoneStyle: (zoneId, styleUpdate) =>
        set((state) => {
          if (!state.templateDraft) {
            return state;
          }

          return {
            templateDraft: {
              ...state.templateDraft,
              zones: state.templateDraft.zones.map((zone) =>
                zone.id === zoneId
                  ? {
                      ...zone,
                      style: { ...zone.style, ...styleUpdate }
                    }
                  : zone
              )
            },
            previewPulseKey: state.previewPulseKey + 1
          };
        }),
      setSelectedZoneId: (zoneId) => set({ selectedZoneId: zoneId }),
      setUnavailableItemIds: (itemIds) => set((state) => ({ unavailableItemIds: itemIds, previewPulseKey: state.previewPulseKey + 1 })),
      setDaypart: (daypart) => set((state) => ({ daypart, previewPulseKey: state.previewPulseKey + 1 })),
      triggerPreviewPulse: () => set((state) => ({ previewPulseKey: state.previewPulseKey + 1 })),
      setMobilePane: (mobilePane) => set({ mobilePane })
    }),
    {
      name: "menuos-builder-draft",
      partialize: (state) => ({
        templateDraft: state.templateDraft,
        daypart: state.daypart
      })
    }
  )
);
