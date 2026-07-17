import { Text, TouchableOpacity } from "react-native";

interface LanguageSelectorProps {
  /** Two-letter language code shown in accent color. Default "EN". */
  language?: string;
  onPress?: () => void;
}

/** "Language EN ▾" selector used in the auth header. */
export default function LanguageSelector({
  language = "EN",
  onPress,
}: LanguageSelectorProps) {
  return (
    <TouchableOpacity
      className="flex-row items-center gap-1"
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text className="text-[13px] text-label">Language</Text>
      <Text className="text-[13px] font-semibold text-accent">{language}</Text>
      <Text className="text-[8px] text-label mt-0.5">▼</Text>
    </TouchableOpacity>
  );
}
