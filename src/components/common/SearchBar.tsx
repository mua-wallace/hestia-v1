import { View, TextInput, TouchableOpacity } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FilterIcon from "./FilterIcon";

interface SearchBarProps {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  /** "white" sits on the grey page (Home); "muted" sits on a white page (Rooms). */
  tone?: "white" | "muted";
  iconSide?: "left" | "right";
  /** Omit to hide the filter icon on screens that have nothing to filter. */
  onFilterPress?: () => void;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search Rooms, Guests,Floors etc",
  tone = "white",
  iconSide = "left",
  onFilterPress,
}: SearchBarProps) {
  const icon = (
    <MaterialCommunityIcons name="magnify" size={20} color="#9CA3AF" />
  );

  return (
    <View className="flex-row items-center gap-3">
      <View
        className={`flex-1 flex-row items-center rounded-xl px-4 h-12 gap-2.5 ${
          tone === "white" ? "bg-white" : "bg-[#F0F1F4]"
        }`}
      >
        {iconSide === "left" && icon}
        <TextInput
          className="flex-1 text-[14px] text-ink"
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor="#B0B4BC"
        />
        {iconSide === "right" && icon}
      </View>

      {onFilterPress && (
        <TouchableOpacity
          className="w-6 h-12 items-center justify-center"
          onPress={onFilterPress}
          activeOpacity={0.6}
        >
          <FilterIcon />
        </TouchableOpacity>
      )}
    </View>
  );
}
