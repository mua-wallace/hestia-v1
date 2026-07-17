import { View } from "react-native";

/** The three-bar filter/menu glyph used by the search bar and the filter modal. */
export default function FilterIcon() {
  return (
    <View className="gap-1.5">
      <View className="w-5 h-0.5 rounded-full bg-heading" />
      <View className="w-5 h-0.5 rounded-full bg-heading" />
      <View className="w-5 h-0.5 rounded-full bg-heading" />
    </View>
  );
}
