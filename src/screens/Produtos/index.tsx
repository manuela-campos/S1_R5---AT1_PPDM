import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import api from "../../api/api";
import { RootStackParamList } from "../../../App";

/* ================== TIPAGEM ================== */

export type Produto = {
  id_produto: number;
  nome_produto: string;
  valor_produto: number;
  vinculo_imagem?: string;
  id_categoria: number;
  nome_categoria?: string;
  data_vencimento?: string;
};

type Quantidades = {
  [key: number]: number;
};

type NavigationProps = NativeStackNavigationProp<
  RootStackParamList,
  "NovoProduto"
>;

/* ================== COMPONENT ================== */

export default function Produtos() {
  const navigation = useNavigation<NavigationProps>();

  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [quantidades, setQuantidades] = useState<Quantidades>({});
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);

  /* ================== API ================== */

  async function carregarProdutos() {
    try {
      const response = await api.get("/produtos");

      const lista: Produto[] =
        response.data?.resultadoSelecionaTodos ?? [];

      setProdutos(lista);
    } catch (error) {
      console.error("Erro ao carregar produtos", error);
      setProdutos([]);
    } finally {
      setLoading(false);
    }
  }

  async function excluirProduto(id: number) {
    try {
      await api.delete(`/produtos/${id}`);
      carregarProdutos();
    } catch (error) {
      console.error("Erro ao excluir produto", error);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  /* ================== FILTRO ================== */

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome_produto
      .toLowerCase()
      .includes(busca.toLowerCase())
  );

  /* ================== QUANTIDADE ================== */

  const aumentar = (id: number) => {
    setQuantidades((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const diminuir = (id: number) => {
    setQuantidades((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  /* ================== RENDER ================== */

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      {/* BUSCA + NOVO */}
      <View style={styles.topo}>
        <TextInput
          placeholder="Pesquisar produto"
          style={styles.textBusca}
          value={busca}
          onChangeText={setBusca}
        />

        <TouchableOpacity
          style={styles.buttonNew}
          onPress={() => navigation.navigate("NovoProduto")}
        >
          <Text style={styles.textButtonNew}>Novo +</Text>
        </TouchableOpacity>
      </View>

      {/* LISTA */}
      {loading ? (
        <Text style={styles.loading}>Carregando produtos...</Text>
      ) : (
        <FlatList
          data={produtosFiltrados}
          keyExtractor={(item) => String(item.id_produto)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 15 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* IMAGEM */}
              {item.vinculo_imagem && (
                <Image
                  source={{ uri: item.vinculo_imagem }}
                  style={styles.image}
                />
              )}

              {/* NOME */}
              <Text style={styles.nomeProduto}>
                {item.nome_produto}
              </Text>

              {/* PREÇO */}
              <Text style={styles.preco}>
                R$ {Number(item.valor_produto).toFixed(2).replace(".", ",")}
              </Text>

              {/* CATEGORIA */}
              <Text style={styles.categoria}>
                {item.nome_categoria
                  ? item.nome_categoria
                  : `Categoria #${item.id_categoria}`}
              </Text>

              {/* AÇÕES */}
              <View style={styles.acoesContainer}>
                <TouchableOpacity
                  style={styles.buttonQtd}
                  onPress={() => diminuir(item.id_produto)}
                >
                  <Text>-</Text>
                </TouchableOpacity>

                <Text style={styles.quantidade}>
                  {quantidades[item.id_produto] || 1}
                </Text>

                <TouchableOpacity
                  style={styles.buttonQtd}
                  onPress={() => aumentar(item.id_produto)}
                >
                  <Text>+</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.buttonEdit}
                  onPress={() =>
                    navigation.navigate("NovoProduto", {
                      produto: item,
                    })
                  }
                >
                  <Text style={styles.textButtons}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.buttonExcluir}
                  onPress={() => excluirProduto(item.id_produto)}
                >
                  <Text style={styles.textButtons}>Excluir</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

/* ================== STYLES ================== */

const styles = StyleSheet.create({
  topo: {
    padding: 15,
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textBusca: {
    backgroundColor: "#EEE",
    borderRadius: 10,
    padding: 12,
    width: "70%",
  },
  buttonNew: {
    backgroundColor: "#1976D2",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  textButtonNew: {
    color: "#FFF",
    fontWeight: "bold",
  },
  loading: {
    textAlign: "center",
    marginTop: 20,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 2,
  },
  image: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 10,
  },
  nomeProduto: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  preco: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 5,
  },
  categoria: {
    textAlign: "center",
    color: "#2E7D32",
    fontWeight: "bold",
    marginBottom: 10,
  },
  acoesContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  buttonQtd: {
    backgroundColor: "#EEE",
    padding: 8,
    borderRadius: 5,
  },
  quantidade: {
    fontWeight: "bold",
    marginHorizontal: 6,
  },
  buttonEdit: {
    backgroundColor: "#F9A825",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonExcluir: {
    backgroundColor: "#C62828",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  textButtons: {
    color: "#FFF",
    fontWeight: "bold",
  },
});