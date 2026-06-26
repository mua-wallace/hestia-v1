import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function SignupScreen() {
    
    return (
        <SafeAreaView edges={
            ["top", "bottom"]
        } style={styles.container}>
            <View>  
           <Text>SignupScreen</Text>
            </View>
        </SafeAreaView>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})