import PrimaryButton from "@/components/common/PrimaryButton";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { Alert, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          setLoading(true);
          try {
            await signOut();
          } catch (error: any) {
            Alert.alert("Error", error?.message || "Could not sign out.");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#f2f4f8" }}
      edges={["top", "bottom"]}
    >
      <View className="flex-1 px-[34px] pt-3">
        <Text className="text-[42px] font-bold text-heading mb-8">Settings</Text>

        {user && (
          <View className="mb-8">
            <Text className="text-[13px] text-label">Signed in as</Text>
            <Text className="text-[16px] font-semibold text-ink">
              {user.name}
            </Text>
            <Text className="text-[14px] text-label">{user.email}</Text>
          </View>
        )}

        <View className="mt-auto mb-4">
          <PrimaryButton
            title="Sign Out"
            onPress={handleSignOut}
            loading={loading}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
