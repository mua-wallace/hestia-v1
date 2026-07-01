import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  background: "#F2F4F8",
  primaryBlue: "#5E78A6",
  headingBlue: "#56709D",
  text: "#333333",
  accentPink: "#F04F9A",
  inputBackground: "#FFFFFF",
  border: "#D8DCE4",
  white: "#FFFFFF",
  labelGray: "#6B7280",
  divider: "#E0E3E8",
  supportBg: "#E8EBF0",
};

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState(
    ""
  );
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
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoRow}>
              <View style={styles.logoIcon}>
                <View style={styles.houseBody} />
                <View style={styles.houseRoof} />
                <View style={styles.houseDoor} />
                <View style={styles.houseChimney} />
              </View>
              <Text style={styles.logoText}>Hestia</Text>
            </View>
            <TouchableOpacity style={styles.langButton}>
              <Text style={styles.langLabel}>Language</Text>
              <Text style={styles.langCode}>EN</Text>
              <Text style={styles.chevron}>▼</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Title */}
          <Text style={styles.title}>Log in</Text>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Company email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your company email"
                placeholderTextColor="#B0B4BC"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#B0B4BC"
                secureTextEntry
              />
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              style={[styles.signInButton, loading && styles.signInButtonDisabled]}
              onPress={handleSignIn}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.signInText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Recover Password */}
            <TouchableOpacity style={styles.recoverButton}>
              <Text style={styles.recoverText}>Recover Password</Text>
              <Text style={styles.recoverArrow}>→</Text>
            </TouchableOpacity>
          </View>

          {/* Support Card */}
          <View style={styles.supportCard}>
            <View style={styles.supportIconWrapper}>
              <View style={styles.supportIconCircle}>
                <Text style={styles.supportIconText}>📞</Text>
              </View>
            </View>
            <View style={styles.supportContent}>
              <Text style={styles.supportTitle}>Customer Service</Text>
              <Text style={styles.supportSubtitle}>
                Having issues with the app?
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 34,
    paddingTop: 12,
    paddingBottom: 40,
  },

  /* ── Header ── */
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  logoIcon: {
    width: 28,
    height: 28,
    position: "relative",
  },
  houseBody: {
    position: "absolute",
    bottom: 2,
    left: 3,
    width: 22,
    height: 16,
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 2,
  },
  houseRoof: {
    position: "absolute",
    top: 2,
    left: 0,
    width: 28,
    height: 0,
    borderLeftWidth: 14,
    borderRightWidth: 14,
    borderBottomWidth: 14,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: COLORS.primaryBlue,
  },
  houseDoor: {
    position: "absolute",
    bottom: 2,
    left: 13,
    width: 6,
    height: 10,
    backgroundColor: COLORS.accentPink,
    borderRadius: 1,
  },
  houseChimney: {
    position: "absolute",
    top: 4,
    right: 3,
    width: 5,
    height: 8,
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 1,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.primaryBlue,
    letterSpacing: -0.3,
  },
  langButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  langLabel: {
    fontSize: 13,
    color: COLORS.labelGray,
  },
  langCode: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.accentPink,
  },
  chevron: {
    fontSize: 8,
    color: COLORS.labelGray,
    marginTop: 2,
  },

  /* ── Divider ── */
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginTop: 16,
    marginBottom: 32,
  },

  /* ── Title ── */
  title: {
    fontSize: 42,
    fontWeight: "700",
    color: COLORS.headingBlue,
    marginBottom: 36,
  },

  /* ── Form ── */
  form: {
    gap: 20,
    marginBottom: 32,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "400",
    color: COLORS.labelGray,
  },
  input: {
    height: 55,
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    paddingHorizontal: 16,
    fontSize: 16,
    color: COLORS.text,
  },

  /* ── Sign In Button ── */
  signInButton: {
    height: 58,
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  signInButtonDisabled: {
    opacity: 0.6,
  },
  signInText: {
    fontSize: 17,
    fontWeight: "600",
    color: COLORS.white,
  },

  /* ── Recover Button ── */
  recoverButton: {
    height: 56,
    backgroundColor: COLORS.inputBackground,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  recoverText: {
    fontSize: 15,
    fontWeight: "500",
    color: COLORS.primaryBlue,
  },
  recoverArrow: {
    fontSize: 15,
    color: COLORS.primaryBlue,
  },

  /* ── Support Card ── */
  supportCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.supportBg,
    borderRadius: 16,
    padding: 16,
    gap: 14,
    marginTop: 8,
  },
  supportIconWrapper: {},
  supportIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  supportIconText: {
    fontSize: 20,
  },
  supportContent: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 2,
  },
  supportSubtitle: {
    fontSize: 13,
    color: COLORS.labelGray,
  },
});
