import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";
import api from "../../api/api";

type Categoria = {
  id_categoria: number;
  nome_categoria: string;
  ativo: number;
};

export default function CategoriasScreen() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaSelecionada, setCategoriaSelecionada] =
    useState<Categoria | null>(null);

  const [modalAdicionar, setModalAdicionar] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);

  const [nomeCategoria, setNomeCategoria] = useState("");

  useEffect(() => {
    carregarCategorias();
  }, []);

  async function carregarCategorias() {
    try {
      const response = await api.get("/categorias");
      const lista: Categoria[] = response.data?.resultadoSelecionaTodos ?? [];
      setCategorias(lista);
    } catch (error) {
      console.error("Erro ao carregar categorias", error);
      setCategorias([]);
    }
  }

  // 🔹 ADICIONAR
  async function adicionarCategoria() {
    try {
      await api.post("/categorias", {
        nome_categoria: nomeCategoria,
        ativo: 1,
      });

      setModalAdicionar(false);
      setNomeCategoria("");
      carregarCategorias();
    } catch (error) {
      console.error("Erro ao adicionar categoria", error);
    }
  }

  // 🔹 EDITAR NOME
  async function editarCategoria() {
    if (!categoriaSelecionada) return;

    try {
      await api.patch(`/categorias/${categoriaSelecionada.id_categoria}`, {
        nome_categoria: nomeCategoria,
      });

      setModalEditar(false);
      setCategoriaSelecionada(null);
      setNomeCategoria("");
      carregarCategorias();
    } catch (error) {
      console.error("Erro ao editar categoria", error);
    }
  }

  // 🔹 ATIVAR / DESATIVAR
  async function toggleCategoria(categoria: Categoria) {
    try {
      await api.patch(`/categorias/${categoria.id_categoria}`, {
        ativo: categoria.ativo === 1 ? 0 : 1,
      });

      carregarCategorias();
    } catch (error) {
      console.error("Erro ao alterar status da categoria", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Categorias</Text>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => setModalAdicionar(true)}
      >
        <Text style={styles.botaoTexto}>+ Nova Categoria</Text>
      </TouchableOpacity>

      <FlatList
        data={categorias}
        keyExtractor={(item) => String(item.id_categoria)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.nome}>{item.nome_categoria}</Text>

              {item.ativo !== 1 && (
                <View style={styles.aviso}>
                  <Text style={styles.avisoTexto}>Desativada</Text>
                </View>
              )}
            </View>

            <View style={styles.acoes}>
              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => {
                  setCategoriaSelecionada(item);
                  setNomeCategoria(item.nome_categoria);
                  setModalEditar(true);
                }}
              >
                <Text style={styles.textoBotaoAcao}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={
                  item.ativo === 1 ? styles.botaoDesativar : styles.botaoAtivar
                }
                onPress={() => toggleCategoria(item)}
              >
                <Text style={styles.textoBotaoAcao}>
                  {item.ativo === 1 ? "Desativar" : "Ativar"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* 🔹 MODAL ADICIONAR */}
      <Modal visible={modalAdicionar} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Nova Categoria</Text>

            <TextInput
              style={styles.input}
              placeholder="Nome da categoria"
              value={nomeCategoria}
              onChangeText={setNomeCategoria}
            />

            <TouchableOpacity
              style={styles.botaoConfirmar}
              onPress={adicionarCategoria}
            >
              <Text style={styles.botaoTexto}>Salvar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalAdicionar(false)}>
              <Text style={styles.cancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔹 MODAL EDITAR */}
      <Modal visible={modalEditar} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>Editar Categoria</Text>

            <TextInput
              style={styles.input}
              value={nomeCategoria}
              onChangeText={setNomeCategoria}
            />

            <TouchableOpacity
              style={styles.botaoConfirmar}
              onPress={editarCategoria}
            >
              <Text style={styles.botaoTexto}>Salvar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalEditar(false)}>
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
  card: {
    backgroundColor: "#F4EDEB",
    borderRadius: 15,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  nome: {
    color: "#3A2D32",
    fontSize: 18,
    fontWeight: "bold",
  },
  acoes: {
    flexDirection: "row",
    gap: 8,
  },
  botaoEditar: {
    backgroundColor: "#F9A825",
    height: 38,
    minWidth: 80,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  botaoDesativar: {
    backgroundColor: "#C62828",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  botaoAtivar: {
    backgroundColor: "#2E7D32",
    height: 38,
    minWidth: 80,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  textoBotaoAcao: {
    color: "#FFF",
    fontWeight: "bold",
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
  },
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  botaoConfirmar: {
    backgroundColor: "#2E7D32",
    padding: 10,
    borderRadius: 8,
  },
  cancelar: {
    textAlign: "center",
    marginTop: 10,
    color: "#555",
  },
  aviso: {
    backgroundColor: "#FADBD8",
    paddingHorizontal: 8,
    borderRadius: 6,
    marginTop: 6,
  },
  avisoTexto: {
    color: "#922B21",
    fontWeight: "bold",
    fontSize: 12,
  },
});
