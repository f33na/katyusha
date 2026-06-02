"use client";

import { create } from "zustand";
import { CARD_TEMPLATES } from "@/entities/business-card";

type FillCardState = {
    selectedTemplateId: string | null;
    fieldValues: Record<string, string>;
    setTemplate: (id: string) => void;
    setField: (key: string, value: string) => void;
    resetCard: () => void;
};

export const useFillCard = create<FillCardState>((set) => ({
    selectedTemplateId: null,
    fieldValues: {},

    setTemplate: (id) => {
        const template = CARD_TEMPLATES.find((t) => t.id === id);
        const initialValues = Object.fromEntries(
            (template?.fields ?? []).map((f) => [f.key, f.value]),
        );
        set({ selectedTemplateId: id, fieldValues: initialValues });
    },

    setField: (key, value) =>
        set((state) => ({
            fieldValues: { ...state.fieldValues, [key]: value },
        })),

    resetCard: () => set({ selectedTemplateId: null, fieldValues: {} }),
}));
