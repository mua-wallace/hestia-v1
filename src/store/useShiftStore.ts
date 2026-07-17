import { create } from "zustand";

export type Shift = "AM" | "PM";

interface ShiftState {
  shift: Shift;
  setShift: (shift: Shift) => void;
}

/** The AM/PM shift is app-wide, so every screen's header stays in sync. */
export const useShiftStore = create<ShiftState>((set) => ({
  shift: "AM",
  setShift: (shift) => set({ shift }),
}));
