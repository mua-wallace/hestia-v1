import { View, Text } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import type { ComponentProps } from "react";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

interface StatusItemProps {
  label: string;
  value: number;
  color: string;
  icon: IconName;
}

export default function StatusItem({
  label,
  value,
  color,
  icon,
}: StatusItemProps) {
  return (
    <View className="items-center flex-1 gap-2">
      {/* Solid status circle with a white count badge on its edge */}
      <View className="relative">
        <View
          className="w-13 h-13 rounded-full items-center justify-center"
          style={{ backgroundColor: color }}
        >
          <MaterialCommunityIcons name={icon} size={26} color="#FFFFFF" />
        </View>
        <View className="absolute -right-1 bottom-0 min-w-5.5 h-5.5 px-1 rounded-full bg-white items-center justify-center border border-divider">
          <Text className="text-[12px] font-bold text-ink">{value}</Text>
        </View>
      </View>
      <Text className="text-[12px] text-label text-center">{label}</Text>
    </View>
  );
}
