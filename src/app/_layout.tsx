import { AuthProvider, useAuth } from "@/context/AuthContext";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";

function RouteGuard() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const authScreen = segments[1];
    const inTabsGroup = segments[0] === "(tabs)";

    if (!user) {
      // disabled for dev - uncomment to enforce auth:
      // if (!inAuthGroup || authScreen === "onboarding") {
      //   router.replace("/(auth)/login");
      // }
    } else if (!user.onboardingCompleted) {
      if (!inAuthGroup || authScreen !== "onboarding") {
        router.replace("/(auth)/onboarding");
      }
    } else {
      if (!inTabsGroup) {
        router.replace("/(tabs)");
      }
    }
  }, [user, isLoading, segments, router]);

  return null;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RouteGuard />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
      </Stack>
    </AuthProvider>
  );
}
