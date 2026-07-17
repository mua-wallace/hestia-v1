import { create } from "zustand";
import { SAMPLE_ROOMS } from "@/constants/sampleRooms";
import type { Room, RoomStatus } from "@/types/rooms";

interface RoomsState {
  rooms: Room[];
  setStatus: (roomId: string, status: RoomStatus) => void;
  toggleFlag: (roomId: string) => void;
}

/**
 * Rooms live in a store so a status change from the "Change Status" sheet is
 * reflected on the card straight away. Seeded from sample data until the
 * Mews/Supabase rooms feed is wired up.
 */
export const useRoomsStore = create<RoomsState>((set) => ({
  rooms: SAMPLE_ROOMS,

  setStatus: (roomId, status) =>
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === roomId ? { ...room, status } : room,
      ),
    })),

  toggleFlag: (roomId) =>
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === roomId ? { ...room, flagged: !room.flagged } : room,
      ),
    })),
}));
