import { Platform, StyleSheet, View } from "react-native";
import RoomCardHeader from "./RoomCardHeader";
import GuestRow from "./GuestRow";
import RoomStatusPill, { type AnchorRect } from "./RoomStatusPill";
import RoomActionsBar from "./RoomActionsBar";
import type { Room } from "@/types/rooms";

interface RoomCardProps {
  room: Room;
  onPressHousekeeper?: () => void;
  /** Receives the status pill's screen rect so the sheet can point at it. */
  onPressStatus?: (anchor: AnchorRect) => void;
}

export default function RoomCard({
  room,
  onPressHousekeeper,
  onPressStatus,
}: RoomCardProps) {
  return (
    <View className="bg-white rounded-2xl border border-[#E9EAEE] mb-3">
      <RoomCardHeader room={room} onPressHousekeeper={onPressHousekeeper} />

      {/* Guests + status pill sit on their own raised panel */}
      <View
        className="flex-row items-center bg-[#F2F3F5] rounded-2xl mx-3 mb-3 px-2.5 py-2"
        style={styles.guestPanel}
      >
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

/* Shadows need platform-specific syntax, so they stay in StyleSheet. */
const styles = StyleSheet.create({
  guestPanel: Platform.select({
    ios: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
    },
    android: { elevation: 2 },
    default: {},
  }),
});
