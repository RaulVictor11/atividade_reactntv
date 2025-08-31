import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [valorProduto, setValorProduto] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [codigo, setCodigo] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularVenda = () => {
    const valor = parseFloat(valorProduto);
    const qtd = parseInt(quantidade);

    if (isNaN(valor) || isNaN(qtd) || qtd <= 0) {
      setResultado("⚠️ Digite valores válidos para produto e quantidade!");
      return;
    }

    let valorCompra = valor * qtd;
    let desconto = 0;
    let condicao = "";

    switch (codigo) {
      case "1":
        desconto = 0.25;
        condicao = "À Vista";
        break;
      case "2":
        desconto = 0.20;
        condicao = "Cheque (30 dias)";
        break;
      case "3":
        desconto = 0.10;
        condicao = "Cartão Crédito (2x)";
        break;
      case "4":
        desconto = 0.05;
        condicao = "Cartão Crédito (3x)";
        break;
      default:
        desconto = 0;
        condicao = "Negociado com vendedor";
    }

    const valorDesconto = valorCompra * desconto;
    const valorFinal = valorCompra - valorDesconto;

    setResultado(
      `🛒 Resumo da Compra:
      - Valor da compra: R$ ${valorCompra.toFixed(2)}
      - Condição de pagamento: ${condicao}
      - Desconto: R$ ${valorDesconto.toFixed(2)}
      - Valor Final: R$ ${valorFinal.toFixed(2)}`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>💰 Cálculo de Valor da Venda</Text>

      <Text>Digite o valor do produto:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={valorProduto}
        onChangeText={setValorProduto}
        placeholder="Ex: 50"
      />

      <Text>Digite a quantidade:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={quantidade}
        onChangeText={setQuantidade}
        placeholder="Ex: 3"
      />

      <Text>Digite o código da forma de pagamento (1 a 4):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={codigo}
        onChangeText={setCodigo}
        placeholder="Ex: 1"
      />

      <Button title="Calcular Venda" onPress={calcularVenda} />

      {resultado ? (
        <Text style={styles.resultado}>{resultado}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f9f9f9",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
  },
  resultado: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e0f7fa",
    borderRadius: 8,
    fontSize: 16,
  },
});
