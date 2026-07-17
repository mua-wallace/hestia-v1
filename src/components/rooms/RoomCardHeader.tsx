import { View, Text, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Avatar from "@/components/common/Avatar";
import RoomFlowIcon from "./RoomFlowIcon";
import { ROOM_FLOW } from "@/constants/roomFlow";
import type { Room } from "@/types/rooms";

const PROGRESS_TONE = {
  default: "text-label",
  success: "text-[#34C759]",
  danger: "text-[#F0453A]",
};

interface RoomCardHeaderProps {
  room: Room;
  onPressHousekeeper?: () => void;
}

export default function RoomCardHeader({
  room,
  onPressHousekeeper,
}: RoomCardHeaderProps) {
  const { housekeeper } = room;
  const toneClass = PROGRESS_TONE[housekeeper.progressTone ?? "default"];

  return (
    <View className="flex-row items-center px-4 py-3">
      {/* Room identity */}
      <View className="flex-1 flex-row items-center gap-2">
        <RoomFlowIcon flow={room.flow} />
        <View className="flex-1">
          <View className="flex-row items-center gap-1.5">
            <Text className="text-[22px] font-bold text-ink">{room.number}</Text>
            <Text className="text-[11px] text-label shrink" numberOfLines={1}>
              {room.type}
            </Text>
            {room.flagged && (
              <MaterialCommunityIcons name="flag" size={15} color="#F0453A" />
            )}
          </View>
          <Text className="text-[12px] font-bold text-ink" numberOfLines={1}>
            {ROOM_FLOW[room.flow].label}
          </Text>
        </View>
      </View>

      <View className="w-px self-stretch bg-divider mx-3" />

      {/* Assigned housekeeper.
          Width/avatar/chevron are tuned so "Finished: 60 mins" and
          "Paused at 18:00" fit on one line without trimming. */}
      <TouchableOpacity
        className="flex-row items-center gap-1.5 w-[48%]"
        activeOpacity={0.7}
        onPress={onPressHousekeeper}
      >
        <Avatar image={housekeeper.avatar} name={housekeeper.name} size={34} />
        <View className="flex-1">
          <Text className="text-[12px] font-bold text-ink" numberOfLines={1}>
            {housekeeper.name}
          </Text>
          <Text className={`text-[11px] ${toneClass}`} numberOfLines={1}>
            {housekeeper.progress}
          </Text>
          {!!housekeeper.note && (
            <Text className="text-[11px] font-bold text-ink" numberOfLines={1}>
              {housekeeper.note}
            </Text>
          )}
        </View>
        <MaterialCommunityIcons name="chevron-right" size={16} color="#9CA3AF" />
      </TouchableOpacity>
    </View>
  );
}
