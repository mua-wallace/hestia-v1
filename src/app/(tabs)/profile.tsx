import {
  StyleSheet,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Profile() {

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
       <Text>Profile screen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});