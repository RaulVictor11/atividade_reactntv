import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [preferencia, setPreferencia] = useState("");
  const [recomendacao, setRecomendacao] = useState("");

  const planejarViagem = () => {
    if (preferencia.toLowerCase() === "praia") {
      setRecomendacao("Sugerimos: Rio de Janeiro 🌴 - Passeio em Copacabana!");
    } else if (preferencia.toLowerCase() === "montanha") {
      setRecomendacao("Sugerimos: Campos do Jordão 🏔️ - Trilhas e natureza!");
    } else if (preferencia.toLowerCase() === "cidade histórica") {
      setRecomendacao("Sugerimos: Ouro Preto 🏛️ - Museus e igrejas antigas!");
    } else {
      setRecomendacao("Não encontramos opções. Tente: praia, montanha ou cidade histórica.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🌍 Planejador de Viagens</Text>
      <Text>Digite sua preferência (praia, montanha, cidade histórica):</Text>

      <TextInput
        style={styles.input}
        value={preferencia}
        onChangeText={setPreferencia}
        placeholder="Ex: praia"
      />

      <Button title="Planejar Viagem" onPress={planejarViagem} />

      {recomendacao !== "" && (
        <Text style={styles.resultado}>{recomendacao}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f0f8ff",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    padding: 10,
    marginVertical: 10,
    borderRadius: 8,
  },
  resultado: {
    marginTop: 20,
    fontSize: 18,
    color: "green",
    fontWeight: "bold",
    textAlign: "center",
  },
});
