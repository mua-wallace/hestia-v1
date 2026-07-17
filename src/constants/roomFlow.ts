import type { IconName } from "@/types/icons";
import type { RoomFlow } from "@/types/rooms";

/**
 * Label + glyph for each room service type, as shown in the Rooms design.
 * `arrows: true` adds the green in / red out arrows beside the door.
 */
export const ROOM_FLOW: Record<
  RoomFlow,
  { label: string; icon: IconName; arrows: boolean }
> = {
  arrival: { label: "Arrival", icon: "door", arrows: true },
  departure: { label: "Departure", icon: "door", arrows: true },
  arrival_departure: {
    label: "Arrival/Departure",
    icon: "door",
    arrows: true,
  },
  stayover: { label: "Stayover", icon: "bed-outline", arrows: false },
  turndown: { label: "Turndown", icon: "sleep", arrows: false },
};
