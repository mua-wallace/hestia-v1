import { create } from "zustand";

/** Screen rect of the tapped avatar, so the preview can sit beside it. */
export interface AnchorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface GuestPreviewState {
  /** URL of the guest photo being previewed, or null when closed. */
  image: string | null;
  name: string | null;
  /** Where the tapped avatar sits on screen. */
  anchor: AnchorRect | null;
  open: (image: string, anchor: AnchorRect, name?: string) => void;
  close: () => void;
}

/**
 * Holds the guest photo tapped in a room card. Lives in a store because the
 * tap happens deep inside GuestRow but the full-screen preview renders at the
 * screen level (AppScreen), where the header position is known.
 */
export const useGuestPreviewStore = create<GuestPreviewState>((set) => ({
  image: null,
  name: null,
  anchor: null,
  open: (image, anchor, name) => set({ image, anchor, name: name ?? null }),
  close: () => set({ image: null, anchor: null, name: null }),
}));
