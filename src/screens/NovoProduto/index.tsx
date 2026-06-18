import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ScrollView,
  Alert,
} from "react-native";
import { useState } from "react";
import api from "../../api/api"; // ajuste o caminho se necessário

export default function NovoProduto() {
  // 🔹 Estados (padrão de sala)
  const [nomeProduto, setNomeProduto] = useState("");
  const [valorProduto, setValorProduto] = useState("");
  const [vinculoImagem, setVinculoImagem] = useState("");
  const [idCategoria, setIdCategoria] = useState("");
  const [dataVencimento, setDataVencimento] = useState("");

  type ProdutoPayload = {
    nome_produto: string;
    valor_produto: number;
    id_categoria: number;
    data_vencimento: string;
    vinculo_imagem?: string;
  };

  // 🔹 Função salvar
  async function salvarProduto() {
    // 🔒 validações de tela
    if (!nomeProduto.trim()) {
      Alert.alert("Erro", "Nome do produto é obrigatório");
      return;
    }

    const valorNumerico = Number(valorProduto.replace(",", "."));
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert("Erro", "Valor do produto inválido");
      return;
    }

    const categoriaNumerica = Number(idCategoria);
    if (isNaN(categoriaNumerica)) {
      Alert.alert("Erro", "Categoria inválida");
      return;
    }

    // 🔒 valida formato da data
    const regexData = /^\d{4}-\d{2}-\d{2}$/;
    if (!regexData.test(dataVencimento)) {
      Alert.alert("Erro", "Data deve estar no formato YYYY-MM-DD");
      return;
    }

    // ✅ payload tipado
    const produto: ProdutoPayload = {
      nome_produto: nomeProduto.trim(),
      valor_produto: valorNumerico,
      id_categoria: categoriaNumerica,
      data_vencimento: dataVencimento,
    };

    // envia imagem SOMENTE se existir
    if (vinculoImagem.trim()) {
      produto.vinculo_imagem = vinculoImagem.trim();
    }

    try {
      console.log("PAYLOAD FINAL:", produto);

      await api.post("/produtos", produto);

      Alert.alert("Sucesso", "Produto cadastrado com sucesso!");

      // limpa campos
      setNomeProduto("");
      setValorProduto("");
      setVinculoImagem("");
      setIdCategoria("");
      setDataVencimento("");
    } catch (error: any) {
      console.log("STATUS:", error.response?.status);
      console.log("ERRO BACKEND:", error.response?.data);

      Alert.alert("Erro", "Não foi possível salvar o produto");
    }
  }
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Novo Produto</Text>

      <TextInput
        placeholder="Nome do produto"
        style={styles.input}
        value={nomeProduto}
        onChangeText={setNomeProduto}
      />

      <TextInput
        placeholder="Valor do produto"
        style={styles.input}
        keyboardType="numeric"
        value={valorProduto}
        onChangeText={setValorProduto}
      />

      <TextInput
        placeholder="URL da imagem"
        style={styles.input}
        value={vinculoImagem}
        onChangeText={setVinculoImagem}
      />

      <TextInput
        placeholder="ID da categoria"
        style={styles.input}
        keyboardType="numeric"
        value={idCategoria}
        onChangeText={setIdCategoria}
      />

      <TextInput
        placeholder="Data de vencimento (YYYY-MM-DD)"
        style={styles.input}
        value={dataVencimento}
        onChangeText={setDataVencimento}
      />

      <TouchableOpacity style={styles.buttonSave} onPress={salvarProduto}>
        <Text style={styles.textSave}>Salvar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  buttonSave: {
    backgroundColor: "#1976D2",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  textSave: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
