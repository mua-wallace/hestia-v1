import { images } from "@/constants/images";
import { Image, Text, View } from "react-native";

interface HestiaLogoProps {
  /** Show the "Hestia" wordmark next to the house mark. Default true. */
  showWordmark?: boolean;
}

/**
 * Hestia brand lockup: the house mark icon + "Hestia" wordmark.
 */
export default function HestiaLogo({ showWordmark = true }: HestiaLogoProps) {
  return (
    <View className="flex-row items-center gap-2">
      <Image
        source={images.hestiaMark}
        style={{ width: 28, height: 28 }}
        resizeMode="contain"
      />
      {showWordmark && (
        <Text className="text-[20px] font-bold text-brand tracking-tight">
          Hestia
        </Text>
      )}
    </View>
  );
}
