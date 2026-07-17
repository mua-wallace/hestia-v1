import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

/** Filled brand-colored call-to-action button with a loading state. */
export default function PrimaryButton({
  title,
  onPress,
  loading = false,
  disabled = false,
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      className={`h-[58px] items-center justify-center rounded bg-brand ${
        isDisabled ? "opacity-60" : ""
      }`}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" />
      ) : (
        <Text className="text-[17px] font-semibold text-white">{title}</Text>
      )}
    </TouchableOpacity>
  );
}
