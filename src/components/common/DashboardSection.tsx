import { View } from "react-native";
import DashboardCard from "./DashboardCard";
import type { DashboardCardData } from "@/types/dashboard";

interface DashboardSectionProps {
  sections: DashboardCardData[];
}

export default function DashboardSection({ sections }: DashboardSectionProps) {
  return (
    <View>
      {sections.map((section) => (
        <DashboardCard
          key={section.id}
          title={section.title}
          total={section.total}
          urgentCount={section.urgentCount}
          statuses={section.statuses}
        />
      ))}
    </View>
  );
}
