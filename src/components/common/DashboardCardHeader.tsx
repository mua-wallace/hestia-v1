import { View, Text } from "react-native";
import UrgentBadge from "./UrgentBadge";

interface DashboardCardHeaderProps {
  title: string;
  total: number;
  urgentCount?: number;
}

export default function DashboardCardHeader({
  title,
  total,
  urgentCount,
}: DashboardCardHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-[22px] text-ink">
        <Text className="font-bold">{total} </Text>
        <Text className="font-semibold">{title}</Text>
      </Text>
      {urgentCount != null && <UrgentBadge count={urgentCount} />}
    </View>
  );
}
