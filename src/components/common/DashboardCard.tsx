import { View } from "react-native";
import DashboardCardHeader from "./DashboardCardHeader";
import StatusGrid from "./StatusGrid";
import type { Status } from "@/types/dashboard";

interface DashboardCardProps {
  title: string;
  total: number;
  urgentCount?: number;
  statuses: Status[];
}

export default function DashboardCard({
  title,
  total,
  urgentCount,
  statuses,
}: DashboardCardProps) {
  return (
    <View className="bg-white rounded-2xl px-4 pt-4 pb-5 mb-3">
      <DashboardCardHeader
        title={title}
        total={total}
        urgentCount={urgentCount}
      />
      <View className="h-px bg-divider my-4" />
      <StatusGrid items={statuses} />
    </View>
  );
}
