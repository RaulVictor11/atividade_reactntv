import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function App() {
  const [numeroSecreto, setNumeroSecreto] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [palpite, setPalpite] = useState("");
  const [mensagem, setMensagem] = useState("");

  const verificarPalpite = () => {
    const numero = parseInt(palpite);

    if (isNaN(numero)) {
      setMensagem("Digite um número válido!");
      return;
    }

    if (numero < numeroSecreto) {
      setMensagem("O número é MAIOR");
    } else if (numero > numeroSecreto) {
      setMensagem("O número é MENOR");
    } else {
      setMensagem("🎉 Parabéns, você acertou!");
    }
  };

  const reiniciarJogo = () => {
    setNumeroSecreto(Math.floor(Math.random() * 100) + 1);
    setPalpite("");
    setMensagem("");
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>Adivinhe o número (1 a 100):</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        value={palpite}
        onChangeText={setPalpite}
        keyboardType="numeric"
      />

      <Button title="Tentar" onPress={verificarPalpite} />

      {mensagem ? (
        <Text style={{ marginTop: 20, fontWeight: "bold" }}>{mensagem}</Text>
      ) : null}

      <View style={{ marginTop: 20 }}>
        <Button title="Reiniciar Jogo" onPress={reiniciarJogo} />
      </View>
    </View>
  );
}
