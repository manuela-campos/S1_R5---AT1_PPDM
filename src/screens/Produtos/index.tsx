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

export type Produto = {
  id: number;
  nomeProduto: string;
  valor_Total: number;
  valorAVista: number;
  //   imagem: string;
};

type Quantidades = {
  [key: string]: number;
};
// type NavigationProps = NativeStackNavigationProp<
//   RootStackParamList,
//   "Produtos"
// >;

export default function Produtos() {
  // const navigation = useNavigation<NavigationProps>();
  const produtos: Produto[] = [
    {
      id: 1,
      nomeProduto: "Teclado",
      valor_Total: 120,
      valorAVista: 105.9,
      //   imagem: "../../../assets/camera.jpg",
    },
    {
      id: 2,
      nomeProduto: "Mouse Gamer",
      valor_Total: 499.99,
      valorAVista: 469.99,
      //   imagem: "../../../assets/camera.jpg",
    },
    {
      id: 3,
      nomeProduto: "Monitor 21.5",
      valor_Total: 650,
      valorAVista: 549.99,
      //   imagem: "../../../assets/camera.jpg",
    },
    {
      id: 4,
      nomeProduto: "Smartphone Sansung S25",
      valor_Total: 2500,
      valorAVista: 2470.99,
      //   imagem: "../../../assets/camera.jpg",
    },
    {
      id: 5,
      nomeProduto: "Monitor Ultra Wide",
      valor_Total: 10000,
      valorAVista: 8000,
      //   imagem: "../../../assets/camera.jpg",
    },
  ];

  //   const navigation = useNavigation<NavigationProps>();
  //   // {'1': 2, "3": 5}
  const [quantidades, setQuantidades] = useState<Quantidades>({});

  const [busca, setBusca] = useState("");

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nomeProduto.toLocaleLowerCase().startsWith(busca.toLowerCase()),
  );

  const aumentar = (id: number) => {
    setQuantidades((valor) => ({
      ...valor, // pega o valor anterior ...
      [id]: (valor[id] || 1) + 1,
    }));
  };
  const diminuir = (id: number) => {
    setQuantidades((valor) => ({
      ...valor, // pega o valor anterior ...
      [id]: valor[id] > 1 ? valor[id] - 1 : 1,
    }));
  };
  return (
    <View style={{ flex: 1 }}>
      {/* <Text>Página Home</Text> */}
      <View style={{ padding: 20, backgroundColor: "#f8f8f8" }}>
        <TextInput
          placeholder="Digite para pesquisar"
          style={styles.textBusca}
          value={busca}
          onChangeText={setBusca}
        />
        <TouchableOpacity style={styles.buttonNew}>
          <Text style={styles.textButtonNew}>Novo + </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* <Image
              source={require("../../../assets/camera.jpg")}
              style={styles.image}
            /> */}
            <Text style={styles.nomeProduto}>{item.nomeProduto}</Text>
            <View style={styles.precosContainer}>
              <Text>Preço: </Text>
              <Text style={styles.precoParcelado}>
                R$ {item.valor_Total.toFixed(2).replace(".", ",")}
              </Text>
            </View>
            <View style={styles.precosContainer}>
              <Text>Categorias: </Text>
              <Text style={styles.categoria}>
                {/* R$ {item.valorAVista.toFixed(2).replace(".", ",")} */}
              </Text>
            </View>
            <View style={styles.acoesContainer}>
              <View style={styles.qtdContainer}>
                <TouchableOpacity
                  onPress={() => diminuir(item.id)}
                  style={styles.buttonQtd}
                >
                  <Text>-</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.quantidade}>{quantidades[item.id] || 1}</Text>

              <View style={styles.qtdContainer}>
                <TouchableOpacity
                  onPress={() => aumentar(item.id)}
                  style={styles.buttonQtd}
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.buttonEdit}>
                <Text style={styles.textButtonsEditExc}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.buttonExcluir}>
                <Text style={styles.textButtonsEditExc}>Excluir</Text>
              </TouchableOpacity>

              {/* <TouchableOpacity
                onPress={() =>
                  navigation.navigate("Detalhes", { produto: item })
                }
              >
                <Text>Ver</Text>
              </TouchableOpacity> */}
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
  nomeProduto: {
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
    paddingVertical: 6,
    borderRadius: 8,
    width: "25%",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: "79%",
    bottom: 40
  },
});
