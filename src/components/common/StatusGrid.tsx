import { View } from "react-native";
import StatusItem from "./StatusItem";
import type { Status } from "@/types/dashboard";

interface StatusGridProps {
  items: Status[];
}

export default function StatusGrid({ items }: StatusGridProps) {
  return (
    <View className="flex-row justify-between">
      {items.map((item) => (
        <StatusItem
          key={item.id}
          label={item.label}
          value={item.value}
          color={item.color}
          icon={item.icon}
        />
      ))}
    </View>
  );
}
