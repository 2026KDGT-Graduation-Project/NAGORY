import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {
  const [message, setMessage] = useState('ボタンを押してJavaと通信しよう');

  const fetchFromJava = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/hello');
      const data = await response.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('エラー：Javaサーバーに繋がりませんでした');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
      <Button title="JavaのAPIを呼ぶ" onPress={fetchFromJava} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  text: { fontSize: 18, marginBottom: 20, textAlign: 'center' },
});
