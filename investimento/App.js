import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function App() {
  const [despesa, setDespesa] = useState("");
  const [receita, setReceita] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularIMC = () => {
    if (!despesa || !receita) {
      setResultado("Preencha receita e despesa!");
      return;
    }

    const inv = parseFloat(despesa) / (parseFloat(receita));
    const res =  1 - inv ;
    const res2 = res * 100 + ("%");

    let classificacao = "";
    if (res >= 15) {
      classificacao = "Invista seu dinheiro";
    } else if (res < 10 && res < 15) {
      classificacao = "Vamos investir no próximo mês";
    } else {
      classificacao = "Vamos continuar tentando";
    }

    setResultado(`Você poupou ${res2} - ${classificacao}`);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>Despesa:</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        keyboardType="numeric"
        value={despesa}
        onChangeText={setDespesa}
      />

      <Text>receita</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        keyboardType="numeric"
        value={receita}
        onChangeText={setReceita}
      />

      <Button title="Verificar situação" onPress={calcularIMC} />

      {resultado ? (
        <Text style={{ marginTop: 20, fontWeight: "bold" }}>{resultado}</Text>
      ) : null}
    </View>
  );
}
