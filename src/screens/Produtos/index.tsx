import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  Image,
} from "react-native";
import { launchImageLibrary } from "react-native-image-picker";
import api from "../../api/api";

export type Produto = {
  id_produto: number;
  nome_produto: string;
  valor_produto: number;
  id_categoria: number;
  data_vencimento: string;
  quantidade_minima: number;
  vinculo_imagem?: string;
};

export default function ProdutosScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(
    null,
  );

  const [modalFormulario, setModalFormulario] = useState(false);
  const [modalExcluir, setModalExcluir] = useState(false);

  const [nomeProduto, setNomeProduto] = useState("");
  const [valorProduto, setValorProduto] = useState("");
  const [idCategoria, setIdCategoria] = useState("");
  const [dataVencimento, setDataVencimento] = useState("");
  const [quantidadeMinima, setQuantidadeMinima] = useState("");
  const [imagem, setImagem] = useState<any>(null);

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    try {
      const response = await api.get("/produtos");
      setProdutos(response.data?.resultadoSelecionaTodos ?? []);
    } catch (error) {
      console.log("Erro ao carregar produtos", error);
    }
  }

  function limparFormulario() {
    setNomeProduto("");
    setValorProduto("");
    setIdCategoria("");
    setDataVencimento("");
    setQuantidadeMinima("");
    setImagem(null);
    setProdutoSelecionado(null);
  }

  const escolherImagem = async () => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      quality: 1,
    });

    if (result.didCancel) return;

    if (result.assets && result.assets.length > 0) {
      setImagem(result.assets[0]);
    }
  };

  async function salvarProduto() {
    try {
      const formData = new FormData();

      formData.append("nome_produto", nomeProduto);
      formData.append("valor_produto", valorProduto);
      formData.append("id_categoria", idCategoria);
      formData.append("data_vencimento", dataVencimento);
      formData.append("quantidade_minima", quantidadeMinima);

      if (imagem) {
        formData.append("imagem", {
          uri: imagem.uri,
          name: imagem.fileName ?? "produto.jpg",
          type: imagem.type ?? "image/jpeg",
        } as any);
      }

      if (produtoSelecionado) {
        await api.patch(
          `/produtos/${produtoSelecionado.id_produto}`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } },
        );
      } else {
        await api.post("/produtos", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setModalFormulario(false);
      limparFormulario();
      carregarProdutos();
    } catch (error: any) {
      console.log("ERRO:", error?.response?.data || error);
      Alert.alert("Erro", "Não foi possível salvar o produto");
    }
  }

  async function excluirProduto() {
    if (!produtoSelecionado) return;

    try {
      await api.delete(`/produtos/${produtoSelecionado.id_produto}`);
      setModalExcluir(false);
      limparFormulario();
      carregarProdutos();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível excluir");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Produtos</Text>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => {
          limparFormulario();
          setModalFormulario(true);
        }}
      >
        <Text style={styles.botaoTexto}>+ Novo Produto</Text>
      </TouchableOpacity>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id_produto)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome_produto}</Text>

            <View style={styles.acoes}>
              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => {
                  setProdutoSelecionado(item);
                  setNomeProduto(item.nome_produto);
                  setValorProduto(String(item.valor_produto));
                  setIdCategoria(String(item.id_categoria));
                  setDataVencimento(item.data_vencimento);
                  setQuantidadeMinima(String(item.quantidade_minima));
                  setModalFormulario(true);
                }}
              >
                <Text style={styles.textoBotao}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoExcluir}
                onPress={() => {
                  setProdutoSelecionado(item);
                  setModalExcluir(true);
                }}
              >
                <Text style={styles.textoBotao}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* MODAL FORM */}
      <Modal visible={modalFormulario} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <TextInput
              placeholder="Nome"
              value={nomeProduto}
              onChangeText={setNomeProduto}
              style={styles.input}
            />
            <TextInput
              placeholder="Valor"
              value={valorProduto}
              onChangeText={setValorProduto}
              style={styles.input}
            />
            <TextInput
              placeholder="ID Categoria"
              value={idCategoria}
              onChangeText={setIdCategoria}
              style={styles.input}
            />
            <TextInput
              placeholder="Data vencimento (YYYY-MM-DD)"
              value={dataVencimento}
              onChangeText={setDataVencimento}
              style={styles.input}
            />
            <TextInput
              placeholder="Qtd mínima"
              value={quantidadeMinima}
              onChangeText={setQuantidadeMinima}
              style={styles.input}
            />

            <TouchableOpacity onPress={escolherImagem}>
              <Text>Selecionar imagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoSalvar}
              onPress={salvarProduto}
            >
              <Text style={styles.botaoTexto}>Salvar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL EXCLUIR */}
      <Modal visible={modalExcluir} transparent animationType="fade">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text>Deseja excluir este produto?</Text>
            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={excluirProduto}
            >
              <Text style={styles.botaoTexto}>Excluir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#2B1E22", padding: 15 },
  titulo: {
    color: "#FFF",
    fontSize: 26,
    textAlign: "center",
    marginBottom: 10,
  },
  botaoAdicionar: {
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  botaoTexto: { color: "#FFF", textAlign: "center", fontWeight: "bold" },
  card: {
    backgroundColor: "#FFF",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  nome: { fontWeight: "bold" },
  acoes: { flexDirection: "row", gap: 8, marginTop: 8 },
  botaoEditar: { backgroundColor: "#F9A825", padding: 8, borderRadius: 6 },
  botaoExcluir: { backgroundColor: "#C62828", padding: 8, borderRadius: 6 },
  textoBotao: { color: "#FFF" },
  modal: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalContent: {
    backgroundColor: "#FFF",
    padding: 20,
    margin: 20,
    borderRadius: 10,
  },
  input: { borderWidth: 1, borderRadius: 6, padding: 8, marginBottom: 8 },
  botaoSalvar: {
    backgroundColor: "#2E7D32",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
  },
});
