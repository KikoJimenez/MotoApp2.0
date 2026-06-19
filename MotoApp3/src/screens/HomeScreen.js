import React from 'react';
import { View, Text, FlatList, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { colors, typography, spacing } from '../theme';
import MotoCard from '../components/MotoCard';
import motosData from '../data/motos.json';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <View style={styles.header}>
        <Text style={styles.label}>CONCESIONARIO</Text>
        <Text style={styles.titulo}>Motos Disponibles</Text>
        <Text style={styles.sub}>{motosData.length} unidades en stock</Text>
      </View>
      <FlatList
        data={motosData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MotoCard moto={item} onPress={(moto) => navigation.navigate('Calculadora', { moto })} />
        )}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.lg, paddingBottom: spacing.md },
  label: { ...typography.label, marginBottom: 4 },
  titulo: { ...typography.h1 },
  sub: { ...typography.body, marginTop: 4 },
  lista: { paddingTop: spacing.sm, paddingBottom: spacing.xl },
});
