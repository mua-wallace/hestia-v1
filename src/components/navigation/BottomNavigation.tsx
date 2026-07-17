import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import NavItem from "./NavItem";
import AIHomeButton from "./AIHomeButton";

interface NavTab {
  key: string;
  icon: string;
  label: string;
  badge?: number;
}

const NAV_TABS: NavTab[] = [
  { key: "home", icon: "🏠", label: "Home" },
  { key: "rooms", icon: "🚪", label: "Rooms" },
  { key: "ai", icon: "", label: "" },
  { key: "chat", icon: "💬", label: "Chat", badge: 3 },
  { key: "tickets", icon: "🎫", label: "Tickets" },
];

interface BottomNavigationProps {
  activeTab: string;
  onTabPress: (key: string) => void;
}

export default function BottomNavigation({
  activeTab,
  onTabPress,
}: BottomNavigationProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + 4 }]}>
      {NAV_TABS.map((tab) => {
        if (tab.key === "ai") {
          return (
            <AIHomeButton
              key="ai"
              onPress={() => onTabPress("ai")}
            />
          );
        }
        return (
          <NavItem
            key={tab.key}
            icon={<TextIcon icon={tab.icon} />}
            label={tab.label}
            badge={tab.badge}
            active={activeTab === tab.key}
            onPress={() => onTabPress(tab.key)}
          />
        );
      })}
    </View>
  );
}

function TextIcon({ icon }: { icon: string }) {
  return <Text style={{ fontSize: 22 }}>{icon}</Text>;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingTop: 4,
  },
});
