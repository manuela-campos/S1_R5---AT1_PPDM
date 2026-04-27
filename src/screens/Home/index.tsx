import { StatusBar } from "expo-status-bar";
import { Pressable, StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";

type NavigationProps = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function Home() {
  const navigation = useNavigation<NavigationProps>();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Text style ={{alignItems: 'center', justifyContent: 'center', marginLeft: "45%", marginTop: 10, fontWeight: 'bold', marginBottom: "80%"}}>Home</Text>
      <TouchableOpacity
        onPress={() => navigation.navigate("Produtos")}
        style={styles.button}
      >
        <Text style={{ fontSize: 18 }}>Produtos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate("Categorias")}
        style={styles.button}
      >
        <Text style={{ fontSize: 18 }}>Categorias</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: " #ffff",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "#35ff35",
    width: "85%",
    height: 48, 
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    // padding: 5,
    marginLeft: 35,
    // marginRight: 5,
    // marginBottom: 10,
    marginTop: 10
  },
});
