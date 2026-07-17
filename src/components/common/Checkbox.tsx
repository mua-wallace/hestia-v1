import { View, Text } from "react-native";

interface CheckboxProps {
  checked: boolean;
}

/** Square checkbox. Presentational only — wrap it in a touchable to toggle. */
export default function Checkbox({ checked }: CheckboxProps) {
  return (
    <View
      className={`w-7 h-7 rounded-md border-2 items-center justify-center ${
        checked ? "bg-brand border-brand" : "bg-white border-line"
      }`}
    >
      {checked && (
        <Text className="text-[15px] leading-[17px] font-bold text-white">✓</Text>
      )}
    </View>
  );
}
