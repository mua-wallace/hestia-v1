import { Text, TextInput, TextInputProps, View } from "react-native";

interface LabeledInputProps extends TextInputProps {
  label: string;
}

/** A form field: a label above a bordered text input. */
export default function LabeledInput({ label, ...inputProps }: LabeledInputProps) {
  return (
    <View className="gap-1.5">
      <Text className="text-[15px] text-ink">{label}</Text>
      <TextInput
        className="h-[55px] rounded bg-white border border-line px-4 text-[16px] text-ink"
        placeholderTextColor="#b0b4bc"
        {...inputProps}
      />
    </View>
  );
}
