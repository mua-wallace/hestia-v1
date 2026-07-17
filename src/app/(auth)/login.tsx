import HestiaLogo from "@/components/common/HestiaLogo";
import LabeledInput from "@/components/common/LabeledInput";
import LanguageSelector from "@/components/common/LanguageSelector";
import PrimaryButton from "@/components/common/PrimaryButton";
import SupportCard from "@/components/common/SupportCard";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      await signIn(email.trim(), password);
    } catch (error: any) {
      Alert.alert("Sign In Failed", error?.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f2f4f8" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerClassName="grow px-6 pt-3 pb-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="flex-row items-center justify-between">
            <HestiaLogo />
            <LanguageSelector />
          </View>

          <View className="h-px bg-divider mt-4" />

          {/* Form block — top-aligned below the header, support pushed to bottom */}
          <View className="flex-1">
            <Text className="text-[42px] font-bold text-heading mt-8 mb-20">
              Log in
            </Text>

            <View className="gap-6">
              <LabeledInput
                label="Company email"
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your company email"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <LabeledInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
              />

              <View className="mt-2">
                <PrimaryButton
                  title="Sign In"
                  onPress={handleSignIn}
                  loading={loading}
                />
              </View>

              {/* Recover Password */}
              <TouchableOpacity
                className="h-14 flex-row items-center justify-center gap-2 rounded bg-white border border-line"
                activeOpacity={0.7}
              >
                <Text className="text-[15px] font-medium text-brand">
                  Recover Password
                </Text>
                <Text className="text-[15px] text-brand">›</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Support — sits at the bottom of the screen */}
          <SupportCard />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
