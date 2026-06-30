import { View, Pressable, Text, StyleSheet, ScrollView, useWindowDimensions, Image } from "react-native";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { tabIcons } from "../constants/images";

const TAB_CONFIG: Record<string, { label: string }> = {
  "(home)": { label: "Home" },
  "(rooms)": { label: "Rooms" },
  "(chats)": { label: "Chats" },
  "(tickets)": { label: "Tickets" },
  "(lost_and_found)": { label: "Lost & Found" },
  "(staff)": { label: "Staff" },
  "(settings)": { label: "Settings" },
};

export default function ScrollableTabBar({
  state,
  navigation,
  insets,
}: BottomTabBarProps) {
  const { width: screenWidth } = useWindowDimensions();
  const tabWidth = screenWidth / 4;
  const mainRoutes = state.routes;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={screenWidth}
        decelerationRate="fast"
        contentContainerStyle={styles.scrollContent}
      >
        {mainRoutes.map((route) => {
          const isFocused =
            route.name === state.routes[state.index].name;
          const config = TAB_CONFIG[route.name];

          if (!config) return null;

          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={[styles.tab, { width: tabWidth }, isFocused && styles.tabActive]}
            >
              <View style={styles.iconWrapper}>
                <Image
                  source={tabIcons[route.name]}
                  style={[
                    styles.icon,
                    { tintColor: isFocused ? "#FF46A3" : "#8E8E93" },
                  ]}
                  resizeMode="contain"
                />
                {route.name === "(chats)" && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>3</Text>
                  </View>
                )}
              </View>
              <Text
                style={[styles.label, isFocused && styles.labelActive]}
              >
                {config.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E5EA",
  },
  scrollContent: {
    flexDirection: "row",
    paddingTop: 8,
  },
  tab: {
    alignItems: "center",
    paddingVertical: 4,
    gap: 4,
    position: "relative",
  },
  tabActive: {},
  label: {
    fontSize: 11,
    color: "#8E8E93",
  },
  labelActive: {
    color: "#FF46A3",
    fontWeight: "600",
  },
  iconWrapper: {
    position: "relative",
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    width: 24,
    height: 24,
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -10,
    backgroundColor: "#FF3B30",
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
});
