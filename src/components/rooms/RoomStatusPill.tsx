import { useRef, type ComponentRef } from "react";
import { TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ROOM_STATUS } from "@/constants/roomStatus";
import type { RoomStatus } from "@/types/rooms";

/** Where the pill sits on screen, so the status sheet can point at it. */
export interface AnchorRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface RoomStatusPillProps {
  status: RoomStatus;
  onPress?: (anchor: AnchorRect) => void;
}

/** Big coloured pill showing the room's cleaning status; chevron opens the status menu. */
export default function RoomStatusPill({ status, onPress }: RoomStatusPillProps) {
  const pillRef = useRef<ComponentRef<typeof TouchableOpacity>>(null);
  const { color, icon, label } = ROOM_STATUS[status];

  /** Measure in window coordinates so the sheet can anchor under this pill. */
  const handlePress = () => {
    if (!onPress) return;
    pillRef.current?.measureInWindow((x, y, width, height) =>
      onPress({ x, y, width, height }),
    );
  };

  return (
    <TouchableOpacity
      ref={pillRef}
      className="flex-row items-center justify-center gap-2 h-[52px] px-5 rounded-full"
      style={{ backgroundColor: color }}
      activeOpacity={0.85}
      onPress={handlePress}
      accessibilityLabel={label}
    >
      <MaterialCommunityIcons name={icon} size={26} color="#FFFFFF" />
      <MaterialCommunityIcons name="chevron-down" size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );
}
