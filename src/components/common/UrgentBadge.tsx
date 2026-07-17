import { View, Text } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

interface UrgentBadgeProps {
  count: number;
}

export default function UrgentBadge({ count }: UrgentBadgeProps) {
  if (count <= 0) return null;

  return (
    <View className="relative">
      <View className="w-11 h-11 rounded-full bg-[#FDE7EF] items-center justify-center">
        <MaterialCommunityIcons name="run" size={22} color="#F0453A" />
      </View>
      <View className="absolute -right-1 -top-1 min-w-5 h-5 px-1 rounded-full bg-[#E53935] items-center justify-center">
        <Text className="text-[11px] font-bold text-white">{count}</Text>
      </View>
    </View>
  );
}
