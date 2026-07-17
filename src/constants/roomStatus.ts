import type { IconName } from "@/types/icons";
import type { RoomStatus } from "@/types/rooms";

/** Icon + pill colour for each cleaning status, as shown in the Rooms design. */
export const ROOM_STATUS: Record<
  RoomStatus,
  { label: string; color: string; icon: IconName }
> = {
  dirty: { label: "Dirty", color: "#5B87E8", icon: "bacteria" },
  in_progress: { label: "In Progress", color: "#EFB230", icon: "vacuum" },
  cleaned: { label: "Cleaned", color: "#3E8EF7", icon: "spray-bottle" },
  inspected: { label: "Inspected", color: "#34C759", icon: "thumb-up" },
};
