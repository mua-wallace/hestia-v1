import { TouchableOpacity, Text, View, StyleSheet } from "react-native";

interface AIHomeButtonProps {
  onPress: () => void;
}

export default function AIHomeButton({ onPress }: AIHomeButtonProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.circle}>
        <Text style={styles.sparkle}>✦</Text>
      </View>
      <Text style={styles.label}>AI Home</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: -16,
  },
  circle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#208AEF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#208AEF",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  sparkle: {
    fontSize: 22,
    color: "#FFFFFF",
  },
  label: {
    fontSize: 10,
    color: "#208AEF",
    fontWeight: "600",
    marginTop: 2,
  },
});
