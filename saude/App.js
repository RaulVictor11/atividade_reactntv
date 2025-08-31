import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const [energia, setEnergia] = useState("");
  const [sono, setSono] = useState("");
  const [estresse, setEstresse] = useState("");
  const [resultado, setResultado] = useState("");

  const avaliarSaude = () => {
    let dicas = "Sugestões:\n";

    if (energia < 5) {
      dicas += "- Tente incluir mais alimentos nutritivos e se exercitar.\n";
    } else {
      dicas += "- Sua energia está boa! Continue mantendo hábitos saudáveis.\n";
    }

    if (sono < 6) {
      dicas += "- Procure dormir pelo menos 7 a 8 horas por noite.\n";
    } else {
      dicas += "- Ótimo! Seu sono está adequado.\n";
    }

    if (estresse > 7) {
      dicas += "- Pratique técnicas de relaxamento, como respiração ou meditação.\n";
    } else {
      dicas += "- Bom! Seu nível de estresse está sob controle.\n";
    }

    setResultado(dicas);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Monitoramento de Saúde</Text>

      <Text>Nível de Energia (0-10):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={energia}
        onChangeText={setEnergia}
      />

      <Text>Horas de Sono:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={sono}
        onChangeText={setSono}
      />

      <Text>Nível de Estresse (0-10):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={estresse}
        onChangeText={setEstresse}
      />

      <Button title="Avaliar Saúde" onPress={avaliarSaude} />

      {resultado !== "" && (
        <View style={styles.resultadoBox}>
          <Text style={styles.resultado}>{resultado}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#999",
    width: "100%",
    padding: 8,
    marginVertical: 10,
    borderRadius: 8,
  },
  resultadoBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#e6f7e6",
    borderRadius: 10,
  },
  resultado: {
    fontSize: 16,
  },
});
