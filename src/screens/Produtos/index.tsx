import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Image,
  ActivityIndicator,
} from "react-native";
import api from "../../api/api";


export type Produto = {
  id_produto: number;
  nome_produto: string;
  valor_produto: number;
  vinculo_imagem?: string;
  id_categoria: number;
  nome_categoria?: string;
};

export default function ProdutosScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);

  // Modais
  const [modalAdicionar, setModalAdicionar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalExcluir, setModalExcluir] = useState(false);

  const [nomeProduto, setNomeProduto] = useState("");
  const [valorProduto, setValorProduto] = useState("");
  const [idCategoria, setIdCategoria] = useState("");
  const [vinculoImagem, setVinculoImagem] = useState("");

  useEffect(() => {
    carregarProdutos();
  }, []);


  function limparFormulario() {
    setNomeProduto("");
    setValorProduto("");
    setIdCategoria("");
    setVinculoImagem("");
    setProdutoSelecionado(null);
  }

  function preencherFormulario(produto: Produto) {
    setProdutoSelecionado(produto);
    setNomeProduto(produto.nome_produto);
    setValorProduto(String(produto.valor_produto));
    setIdCategoria(String(produto.id_categoria));
    setVinculoImagem(produto.vinculo_imagem || "");
  }


  // BUSCAR PRODUTOS
  async function carregarProdutos() {
    try {
      setLoading(true);
      const response = await api.get("/produtos");
      const lista: Produto[] = response.data?.resultadoSelecionaTodos || response.data || [];
      setProdutos(lista);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
      setProdutos([]);
    } finally {
      setLoading(false);
    }
  }

  async function adicionarProduto() {
    try {
      await api.post("/produtos", {
        nome_produto: nomeProduto,
        valor_produto: Number(valorProduto.replace(",", ".")), // Trata vírgula decimal
        id_categoria: Number(idCategoria),
        vinculo_imagem: vinculoImagem || null,
      });

      setModalAdicionar(false);
      limparFormulario();
      carregarProdutos();
    } catch (error) {
      console.error("Erro ao adicionar produto:", error);
    }
  }

  async function editarProduto() {
    if (!produtoSelecionado) return;

    try {
      await api.put(`/produtos/${produtoSelecionado.id_produto}`, {
        nome_produto: nomeProduto,
        valor_produto: Number(valorProduto.replace(",", ".")),
        id_categoria: Number(idCategoria),
        vinculo_imagem: vinculoImagem || null,
      });

      setModalEditar(false);
      limparFormulario();
      carregarProdutos();
    } catch (error) {
      console.error("Erro ao editar produto:", error);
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
      console.error("Erro ao excluir produto:", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Produtos</Text>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => setModalAdicionar(true)}
      >
        <Text style={styles.botaoTexto}>+ Novo Produto</Text>
      </TouchableOpacity>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FFF" />
          <Text style={styles.loadingTexto}>Carregando produtos...</Text>
        </View>
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => String(item.id_produto)}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              
              {/* CONTAINER DA IMAGEM */}
              <View style={styles.imagemContainer}>
                {item.vinculo_imagem ? (
                  <Image source={{ uri: item.vinculo_imagem }} style={styles.image} />
                ) : (
                  <Text style={styles.semImagem}>Sem Foto</Text>
                )}
              </View>

              {/* DADOS DO PRODUTO */}
              <View style={styles.infoContainer}>
                <Text style={styles.nome} numberOfLines={1}>{item.nome_produto}</Text>
                <Text style={styles.preco}>
                  R$ {Number(item.valor_produto).toFixed(2).replace(".", ",")}
                </Text>
                <Text style={styles.categoria}>
                  {item.nome_categoria ? item.nome_categoria : `Categoria #${item.id_categoria}`}
                </Text>
              </View>

              {/* BOTÕES DE AÇÃO */}
              <View style={styles.acoes}>
                <TouchableOpacity
                  style={styles.botaoEditar}
                  onPress={() => {
                    preencherFormulario(item);
                    setModalEditar(true);
                  }}
                >
                  <Text style={styles.textoBotaoAcao}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.botaoExcluirAcao}
                  onPress={() => {
                    setProdutoSelecionado(item);
                    setModalExcluir(true);
                  }}
                >
                  <Text style={styles.textoBotaoAcao}>Excluir</Text>
                </TouchableOpacity>
              </View>

            </View>
          )}
        />
      )}

      {/* MODAL: ADICIONAR PRODUTO */}
      <Modal visible={modalAdicionar} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Novo Produto</Text>

            <TextInput
              style={styles.input}
              placeholder="Nome do produto"
              value={nomeProduto}
              onChangeText={setNomeProduto}
            />
            <TextInput
              style={styles.input}
              placeholder="Preço (Ex: 4.50)"
              keyboardType="numeric"
              value={valorProduto}
              onChangeText={setValorProduto}
            />
            <TextInput
              style={styles.input}
              placeholder="ID da Categoria"
              keyboardType="numeric"
              value={idCategoria}
              onChangeText={setIdCategoria}
            />
            <TextInput
              style={styles.input}
              placeholder="URL da Imagem (Opcional)"
              value={vinculoImagem}
              onChangeText={setVinculoImagem}
            />

            <TouchableOpacity style={styles.botaoConfirmar} onPress={adicionarProduto}>
              <Text style={styles.botaoTexto}>Salvar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { setModalAdicionar(false); limparFormulario(); }}>
              <Text style={styles.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* MODAL: EDITAR PRODUTO */}
      <Modal visible={modalEditar} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Editar Produto</Text>

            <TextInput
              style={styles.input}
              placeholder="Nome do produto"
              value={nomeProduto}
              onChangeText={setNomeProduto}
            />
            <TextInput
              style={styles.input}
              placeholder="Preço"
              keyboardType="numeric"
              value={valorProduto}
              onChangeText={setValorProduto}
            />
            <TextInput
              style={styles.input}
              placeholder="ID da Categoria"
              keyboardType="numeric"
              value={idCategoria}
              onChangeText={setIdCategoria}
            />
            <TextInput
              style={styles.input}
              placeholder="URL da Imagem"
              value={vinculoImagem}
              onChangeText={setVinculoImagem}
            />

            <TouchableOpacity style={styles.botaoConfirmar} onPress={editarProduto}>
              <Text style={styles.botaoTexto}>Salvar Alterações</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { setModalEditar(false); limparFormulario(); }}>
              <Text style={styles.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔹 MODAL: CONFIRMAR EXCLUSÃO */}
      <Modal visible={modalExcluir} transparent animationType="fade">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Confirmar Exclusão</Text>
            
            <Text style={styles.textoConfirmacao}>
              Tem certeza que deseja excluir o produto{" "}
              <Text style={{ fontWeight: "bold" }}>{produtoSelecionado?.nome_produto}</Text>?
            </Text>

            <TouchableOpacity style={styles.botaoExcluir} onPress={excluirProduto}>
              <Text style={styles.botaoTexto}>Sim, Excluir</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { setModalExcluir(false); limparFormulario(); }}>
              <Text style={styles.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2B1E22",
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  titulo: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  botaoAdicionar: {
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  botaoTexto: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingTexto: {
    color: "#FFF",
    marginTop: 10,
  },
  card: {
    backgroundColor: "#F4EDEB",
    borderRadius: 15,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  imagemContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: "#DDD",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  semImagem: {
    fontSize: 10,
    color: "#777",
    fontWeight: "bold",
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },
  nome: {
    color: "#3A2D32",
    fontSize: 16,
    fontWeight: "bold",
  },
  preco: {
    color: "#2E7D32",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 2,
  },
  categoria: {
    color: "#776A6E",
    fontSize: 12,
    marginTop: 2,
  },
  acoes: {
    flexDirection: "row",
    gap: 6,
  },
  botaoEditar: {
    backgroundColor: "#F9A825",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: "center",
  },
  botaoExcluirAcao: {
    backgroundColor: "#C62828",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    justifyContent: "center",
  },
  textoBotaoAcao: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 13,
  },
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFF",
    width: "85%",
    padding: 20,
    borderRadius: 12,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#3A2D32",
    textAlign: "center",
  },
  textoConfirmacao: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    color: "#3A2D32",
  },
  botaoConfirmar: {
    backgroundColor: "#2E7D32",
    padding: 12,
    borderRadius: 8,
  },
  botaoExcluir: {
    backgroundColor: "#C62828",
    padding: 12,
    borderRadius: 8,
  },
  cancelar: {
    textAlign: "center",
    marginTop: 15,
    color: "#555",
    fontWeight: "500",
  },
});