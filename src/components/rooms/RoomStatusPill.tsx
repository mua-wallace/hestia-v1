import { TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ROOM_STATUS } from "@/constants/roomStatus";
import type { RoomStatus } from "@/types/rooms";

interface RoomStatusPillProps {
  status: RoomStatus;
  onPress?: () => void;
}

/** Big coloured pill showing the room's cleaning status; chevron opens the status menu. */
export default function RoomStatusPill({ status, onPress }: RoomStatusPillProps) {
  const { color, icon, label } = ROOM_STATUS[status];

  return (
    <TouchableOpacity
      className="flex-row items-center justify-center gap-2 h-[52px] px-5 rounded-full"
      style={{ backgroundColor: color }}
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityLabel={label}
    >
      <MaterialCommunityIcons name={icon} size={26} color="#FFFFFF" />
      <MaterialCommunityIcons name="chevron-down" size={24} color="#FFFFFF" />
    </TouchableOpacity>
  );
}
