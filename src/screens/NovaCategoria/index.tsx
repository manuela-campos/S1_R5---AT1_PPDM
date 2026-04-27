import { StatusBar } from "expo-status-bar";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { RouteProp, useRoute } from "@react-navigation/native";

type DetalhesRouteProp = RouteProp<RootStackParamList, "NovaCategoria">;

export default function CategoriasNovas() {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Digite o nome da categoria"
        style={styles.textName}
      ></TextInput>

    <TouchableOpacity style={styles.buttonSave}>
       <Text style={styles.textSave}>Salvar</Text>
   </TouchableOpacity>;

    </View>
  );
 
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: " #ffff",
    alignItems: "center",
    justifyContent: "center",
  },
  textName: {
    borderRadius: 25,
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
    elevation: 5,
    width: "95%",
    marginBottom: "120%",
  },
  button: {
    backgroundColor: "#35ff35",
    width: "50%",
    height: 48,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: "25%",
    marginTop: "80%",
  },
   buttonSave: {
    backgroundColor: "#6200ee",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    width: "50%",
    justifyContent: "center",
    alignItems: "center",
  },
  textSave: {
    color: "white",
    fontWeight: "bold",
  },
});
