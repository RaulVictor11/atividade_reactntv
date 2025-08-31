import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function App() {
  const [genero, setGenero] = useState("");
  const [resultado, setResultado] = useState("");

  const escolher = () => {
    if (!genero) {
      setResultado("Digite o seu gênero favorito!");
      return;
    }

    let indicacao = "";
    if (genero === "Drama") {
      indicacao = "Forrest Gump, À procura da felicidade, Clube da Luta";
    } else if (genero === "Comédia") {
      indicacao = "Se beber, não case!, As Branquelas, Superbad";
    } else if (genero === "Ação") {
      indicacao = "John Wick, Mad Max: Estrada da fúria, Gladiador";
    } else {
      indicacao = "Você digitou um gênero inválido. Gêneros disponíveis: Ação / Comédia / Drama";
    }

    setResultado(indicacao);
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text>Qual o seu gênero de filmes favorito? (Digite com acentuação)</Text>
      <TextInput
        style={{ borderWidth: 1, marginBottom: 10, padding: 5 }}
        value={genero}
        onChangeText={setGenero}
      />

      <Button title="Ver recomendações" onPress={escolher} />

      {resultado ? (
        <Text style={{ marginTop: 20, fontWeight: "bold" }}>{resultado}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
