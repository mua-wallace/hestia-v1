import { View, Text, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import ShiftToggle from "./ShiftToggle";
import { useShiftStore } from "@/store/useShiftStore";

interface TitleHeaderProps {
  title: string;
  onBack?: () => void;
}

/** Back arrow + screen title + shift toggle. Used by screens below the tab roots. */
export default function TitleHeader({ title, onBack }: TitleHeaderProps) {
  const shift = useShiftStore((state) => state.shift);
  const setShift = useShiftStore((state) => state.setShift);

  return (
    <View className="flex-row items-center gap-1 px-4 pt-2 pb-4">
      {onBack && (
        <TouchableOpacity
          className="w-9 h-9 items-center justify-center"
          activeOpacity={0.6}
          onPress={onBack}
          accessibilityLabel="Go back"
        >
          <MaterialCommunityIcons name="chevron-left" size={30} color="#5E78A6" />
        </TouchableOpacity>
      )}
      <Text className="flex-1 text-[26px] font-bold text-heading">{title}</Text>
      <ShiftToggle value={shift} onChange={setShift} />
    </View>
  );
}
