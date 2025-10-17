import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const App: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="location-outline" size={28} color="#FE6A3C" />
        <Text style={styles.title}>Labuan Bajo</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.paragraph}>Simple placeholder screen to verify app bundle and vector icons.</Text>
        <View style={styles.row}>
          <Ionicons name="star" size={20} color="gold" />
          <Text style={styles.paragraph}> 5.0 — Excellent</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginLeft: 10 },
  body: { padding: 16 },
  paragraph: { fontSize: 16, color: '#333' },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
});

export default App;
