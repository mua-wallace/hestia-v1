import AppScreen from "@/components/common/AppScreen";
import DashboardSection from "@/components/common/DashboardSection";
import { SAMPLE_FLOORS, SAMPLE_USER } from "@/constants/sampleData";
import type { DashboardCardData } from "@/types/dashboard";

const STATUS_COLORS = {
  dirty: "#F0453A",
  progress: "#F5B301",
  cleaned: "#3E8EF7",
  inspected: "#34C759",
};

const buildStatuses = (
  dirty: number,
  progress: number,
  cleaned: number,
  inspected: number
): DashboardCardData["statuses"] => [
  { id: "dirty", label: "Dirty", value: dirty, color: STATUS_COLORS.dirty, icon: "bacteria" },
  { id: "progress", label: "In Progress", value: progress, color: STATUS_COLORS.progress, icon: "vacuum" },
  { id: "cleaned", label: "Cleaned", value: cleaned, color: STATUS_COLORS.cleaned, icon: "spray-bottle" },
  { id: "inspected", label: "Inspected", value: inspected, color: STATUS_COLORS.inspected, icon: "thumb-up" },
];

const SAMPLE_DASHBOARD: DashboardCardData[] = [
  { id: "flagged", title: "Flagged", total: 8, urgentCount: 4, statuses: buildStatuses(4, 2, 1, 1) },
  { id: "arrivals", title: "Arrivals", total: 30, urgentCount: 2, statuses: buildStatuses(20, 5, 3, 2) },
  { id: "stayovers", title: "StayOvers", total: 28, statuses: buildStatuses(10, 8, 6, 4) },
  { id: "departures", title: "Departures", total: 18, statuses: buildStatuses(7, 6, 3, 2) },
];

export default function HomeScreen() {
  return (
    <AppScreen user={SAMPLE_USER} floors={SAMPLE_FLOORS}>
      <DashboardSection sections={SAMPLE_DASHBOARD} />
    </AppScreen>
  );
}
