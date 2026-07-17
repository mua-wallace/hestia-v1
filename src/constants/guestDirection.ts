import type { IconName } from "@/types/icons";
import type { GuestDirection } from "@/types/rooms";

/** Colour + glyph for the small badge on a guest's avatar. */
export const GUEST_DIRECTION: Record<
  GuestDirection,
  { color: string; icon: IconName }
> = {
  arrival: { color: "#34C759", icon: "arrow-left" },
  departure: { color: "#F0453A", icon: "arrow-right" },
  stayover: { color: "#29B6E8", icon: "bed" },
  turndown: { color: "#7E57C2", icon: "weather-night" },
};
