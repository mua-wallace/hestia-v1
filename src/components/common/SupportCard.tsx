import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface SupportCardProps {
  title?: string;
  subtitle?: string;
  onPress?: () => void;
}

/**
 * "Customer Service" support row shown at the bottom of the auth screens:
 * a white house-shaped tile with a pink phone, next to centered text.
 */
export default function SupportCard({
  title = "Customer Service",
  subtitle = "Having issues with the app?",
  onPress,
}: SupportCardProps) {
  return (
    <TouchableOpacity
      className="flex-row items-center justify-center gap-3"
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      {/* House-shaped tile (StyleSheet: triangle roof + absolute layering) */}
      <View style={styles.tile}>
        <View style={styles.roof} />
        <View style={styles.body} />
        <Text style={styles.phone}>{"☎︎"}</Text>
      </View>

      <View>
        <Text className="text-[15px] font-bold text-heading">{title}</Text>
        <Text className="text-[13px] text-label">{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}

const WHITE = "#ffffff";
const ACCENT = "#f04f9a";

const styles = StyleSheet.create({
  tile: {
    width: 46,
    height: 44,
    position: "relative",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  roof: {
    position: "absolute",
    top: 0,
    left: 1,
    width: 0,
    height: 0,
    borderLeftWidth: 22,
    borderRightWidth: 22,
    borderBottomWidth: 16,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: WHITE,
  },
  body: {
    position: "absolute",
    bottom: 0,
    left: 4,
    width: 38,
    height: 30,
    backgroundColor: WHITE,
    borderRadius: 6,
  },
  phone: {
    position: "absolute",
    bottom: 6,
    fontSize: 20,
    lineHeight: 22,
    color: ACCENT,
  },
});
