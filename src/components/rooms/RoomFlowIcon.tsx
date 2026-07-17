import { View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { ROOM_FLOW } from "@/constants/roomFlow";
import type { RoomFlow } from "@/types/rooms";

interface RoomFlowIconProps {
  flow: RoomFlow;
}

/**
 * Service glyph for a room: a door with a green in-arrow (arrival) and/or a
 * red out-arrow (departure). Stayover and turndown have their own glyph and
 * show no arrows.
 */
export default function RoomFlowIcon({ flow }: RoomFlowIconProps) {
  const { icon, arrows } = ROOM_FLOW[flow];
  const showArrival = flow === "arrival" || flow === "arrival_departure";
  const showDeparture = flow === "departure" || flow === "arrival_departure";

  return (
    <View className="flex-row items-center">
      <MaterialCommunityIcons name={icon} size={28} color="#5E78A6" />
      {arrows && (
        <View className="gap-0.5">
          {showArrival && (
            <MaterialCommunityIcons
              name="arrow-left"
              size={13}
              color="#34C759"
            />
          )}
          {showDeparture && (
            <MaterialCommunityIcons
              name="arrow-right"
              size={13}
              color="#F0453A"
            />
          )}
        </View>
      )}
    </View>
  );
}
