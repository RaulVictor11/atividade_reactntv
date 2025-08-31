import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [meta, setMeta] = useState('');
  const [feito, setFeito] = useState('');
  const [feedback, setFeedback] = useState('');

  const analisarProgresso = () => {
    const metaNum = parseInt(meta);
    const feitoNum = parseInt(feito);

    if (isNaN(metaNum) || isNaN(feitoNum)) {
      setFeedback("⚠️ Digite valores válidos!");
      return;
    }

    let msg = `Meta: ${metaNum} min | Feito: ${feitoNum} min\n`;

    if (feitoNum >= metaNum) {
      msg += "✅ Parabéns! Você atingiu sua meta!\nSugestão: Experimente treinos de intensidade maior, como HIIT ou corrida.";
    } else if (feitoNum >= metaNum * 0.7) {
      msg += "💪 Bom trabalho! Está quase lá!\nSugestão: Inclua exercícios de resistência (flexões, agachamentos).";
    } else {
      msg += "🔥 Você fez menos da metade da meta.\nSugestão: Tente caminhadas leves ou alongamentos para ganhar consistência.";
    }

    setFeedback(msg);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>🏋️ Rastreador de Exercícios</Text>

      <Text style={styles.label}>Informe sua meta (em minutos):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={meta}
        onChangeText={setMeta}
        placeholder="Ex: 60"
      />

      <Text style={styles.label}>Quanto você fez hoje (em minutos):</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={feito}
        onChangeText={setFeito}
        placeholder="Ex: 40"
      />

      <Button title="Analisar Progresso" onPress={analisarProgresso} />

      {feedback ? (
        <View style={styles.resultado}>
          <Text style={styles.feedback}>{feedback}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
    marginBottom: 10,
  },
  resultado: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e0ffe0',
    borderRadius: 8,
  },
  feedback: {
    fontSize: 16,
    textAlign: 'center',
  },
});
