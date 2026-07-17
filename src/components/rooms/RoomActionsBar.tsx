import { View, Text } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

interface RoomActionsBarProps {
  count: number;
}

/** Grey strip at the foot of a room card: urgent, note, and a count chip. */
export default function RoomActionsBar({ count }: RoomActionsBarProps) {
  return (
    <View className="flex-row items-center bg-[#F2F3F5] rounded-xl px-3 py-2.5 mx-3 mb-3">
      <View className="w-9 h-9 rounded-full bg-[#F0453A] items-center justify-center">
        <MaterialCommunityIcons name="run" size={20} color="#FFFFFF" />
      </View>
      <View className="w-9 h-9 rounded-full bg-white border border-divider items-center justify-center -ml-2">
        <MaterialCommunityIcons name="pencil" size={17} color="#F0453A" />
      </View>
      <View className="w-7 h-7 rounded-full bg-[#F04F9A] items-center justify-center -ml-2">
        <Text className="text-[12px] font-bold text-white">{count}</Text>
      </View>
    </View>
  );
}
