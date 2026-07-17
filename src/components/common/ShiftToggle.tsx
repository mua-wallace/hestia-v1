import { View, Text, TouchableOpacity } from "react-native";
import type { Shift } from "@/store/useShiftStore";

interface ShiftToggleProps {
  value: Shift;
  onChange: (value: Shift) => void;
}

const OPTIONS: Shift[] = ["AM", "PM"];

export default function ShiftToggle({ value, onChange }: ShiftToggleProps) {
  return (
    <View className="flex-row bg-white rounded-full p-1 border border-divider">
      {OPTIONS.map((option) => {
        const active = value === option;
        return (
          <TouchableOpacity
            key={option}
            className={`px-5 py-1.5 rounded-full ${active ? "bg-brand" : ""}`}
            activeOpacity={0.7}
            onPress={() => onChange(option)}
          >
            <Text
              className={`text-[13px] font-semibold ${
                active ? "text-white" : "text-placeholder"
              }`}
            >
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
