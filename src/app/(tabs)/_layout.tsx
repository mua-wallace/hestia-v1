import { Tabs } from "expo-router/js-tabs";
import ScrollableTabBar from "@/components/ScrollableTabBar";

export default function TabsLayout() {
  return (
    <Tabs
      initialRouteName="index"
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <ScrollableTabBar {...props} />}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="rooms" />
      <Tabs.Screen name="chats" />
      <Tabs.Screen name="tickets" />
      <Tabs.Screen name="lost_and_found" />
      <Tabs.Screen name="staff" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
