import type { ComponentProps } from "react";
import type MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export interface Status {
  id: string;
  label: string;
  value: number;
  /** Solid circle color for this status. */
  color: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
}

export interface DashboardCardData {
  id: string;
  title: string;
  total: number;
  urgentCount?: number;
  statuses: Status[];
}

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface Floor {
  id: string;
  label: string;
  rooms: number;
}
