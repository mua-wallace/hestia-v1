import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import type { ReactNode } from "react";

interface NavItemProps {
  icon: ReactNode;
  label: string;
  badge?: number;
  active: boolean;
  onPress: () => void;
}

export default function NavItem({
  icon,
  label,
  badge,
  active,
  onPress,
}: NavItemProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.iconWrapper}>
        {icon}
        {badge != null && badge > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
      <Text style={[styles.label, active && styles.labelActive]}>
        {label}
      </Text>
      {active && <View style={styles.activeIndicator} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingVertical: 6,
    position: "relative",
  },
  iconWrapper: {
    position: "relative",
    marginBottom: 2,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -8,
    backgroundColor: "#FF3B30",
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  label: {
    fontSize: 10,
    color: "#9CA3AF",
  },
  labelActive: {
    color: "#208AEF",
    fontWeight: "600",
  },
  activeIndicator: {
    position: "absolute",
    top: 0,
    width: 24,
    height: 3,
    backgroundColor: "#208AEF",
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
});
