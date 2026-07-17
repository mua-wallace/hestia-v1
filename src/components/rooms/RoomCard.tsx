import { View } from "react-native";
import RoomCardHeader from "./RoomCardHeader";
import GuestRow from "./GuestRow";
import RoomStatusPill from "./RoomStatusPill";
import RoomActionsBar from "./RoomActionsBar";
import type { Room } from "@/types/rooms";

interface RoomCardProps {
  room: Room;
  onPressHousekeeper?: () => void;
  onPressStatus?: () => void;
}

export default function RoomCard({
  room,
  onPressHousekeeper,
  onPressStatus,
}: RoomCardProps) {
  return (
    <View className="bg-white rounded-2xl border border-[#E9EAEE] mb-3 overflow-hidden">
      <RoomCardHeader room={room} onPressHousekeeper={onPressHousekeeper} />

      {/* Guests + status pill */}
      <View className="flex-row items-center px-3 py-2">
        <View className="flex-1">
          {room.guests.map((guest) => (
            <GuestRow key={guest.id} guest={guest} />
          ))}
        </View>
        <View className="ml-3">
          <RoomStatusPill status={room.status} onPress={onPressStatus} />
        </View>
      </View>

      {room.actionsCount != null && <RoomActionsBar count={room.actionsCount} />}
    </View>
  );
}
