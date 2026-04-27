import { StatusBar } from "expo-status-bar";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  FlatList,
  View,
  Image,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../App";
import { useState } from "react";

// type NavigationProps = NativeStackNavigationProp<RootStackParamList, "Home">;

export type Categoria = {
  id: number;
  nomeCategoria: string;
};

type Quantidades = {
  [key: string]: number;
};
type NavigationProps = NativeStackNavigationProp<
  RootStackParamList,
  "NovaCategoria"
>;

export default function Categorias() {
  // const navigation = useNavigation<NavigationProps>();
  const categorias: Categoria[] = [
    {
      id: 1,
      nomeCategoria: "Carregadores",
    },
    {
      id: 2,
      nomeCategoria: "Filmadora digital",
    },
    {
      id: 3,
      nomeCategoria: "Monitores",
    },
    {
      id: 4,
      nomeCategoria: "Smartphones",
    },
    {
      id: 5,
      nomeCategoria: "Jogos",
    },
  ];

  const navigation = useNavigation<NavigationProps>();
  //   // {'1': 2, "3": 5}
  const [quantidades, setQuantidades] = useState<Quantidades>({});

  const [busca, setBusca] = useState("");

  const categoriasFiltrados = categorias.filter((categoria) =>
    categoria.nomeCategoria.toLocaleLowerCase().startsWith(busca.toLowerCase()),
  );

  return (
    <View style={{ flex: 1 }}>
      
      <View style={{ padding: 20, backgroundColor: "#f8f8f8" }}>
        <TextInput
          placeholder="Digite para pesquisar"
          style={styles.textBusca}
          value={busca}
          onChangeText={setBusca}
        />
        <TouchableOpacity
          style={styles.buttonNew}
          onPress={() =>
            navigation.navigate("NovaCategoria")
          }
        >
          <Text style={styles.textButtonNew}>Novo + </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categoriasFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* <Image
              source={require("../../../assets/icon.png")}
              style={styles.image}
            /> */}
            <Text style={styles.nomeCategoria}>{item.nomeCategoria}</Text>

            <View style={styles.butoes}>
              <TouchableOpacity style={styles.buttonEdit}>
                <Text style={styles.textButtonsEditExc}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.buttonExcluir}>
                <Text style={styles.textButtonsEditExc}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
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
  textBusca: {
    borderRadius: 25,
    backgroundColor: "#fff",
    padding: 15,
    width: "75%",
    alignItems: "center",
    elevation: 5,
  },

  // button: {
  //   backgroundColor: "#35ff35",
  //   width: "50%",
  //   height: 48,
  //   alignItems: "center",
  //   justifyContent: 'center',
  //   borderRadius: 5
  // },
  image: {
    width: 100,
    height: 100,
    marginBottom: 10,
    resizeMode: "contain",
  },
  card: {
    backgroundColor: "#ffff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  nomeCategoria: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  precosContainer: {
    flexDirection: "row",
    margin: 15,
  },

  precoParcelado: {
    color: "#777",
    fontSize: 14,
  },
  categoria: {
    color: "#2E7D32",
    fontSize: 16,
    fontWeight: "bold",
  },
  acoesContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    justifyContent: "space-between",
    width: "100%",
  },
  qtdContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonQtd: {
    backgroundColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 5,
  },
  quantidade: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonEdit: {
    backgroundColor: "#2E7D32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    width: "25%",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonExcluir: {
    backgroundColor: "#E3242B",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    width: "25%",
    justifyContent: "center",
    alignItems: "center",
  },
  textButtonsEditExc: {
    color: "white",
    fontWeight: "bold",
  },
  textButtonNew: {
    color: "white",
    fontWeight: "bold",
  },
  buttonNew: {
    backgroundColor: "#1976D2",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 8,
    width: "25%",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "79%",
    marginTop: -35
  },
  butoes: {
    flexDirection: "row",
    gap: 10,
  },
});
