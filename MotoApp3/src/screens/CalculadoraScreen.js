import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, SafeAreaView, StatusBar, Alert,
} from 'react-native';
import { colors, typography, spacing, radius } from '../theme';
import { calcularDepreciacion, formatCOP } from '../utils/calculadora';

export default function CalculadoraScreen({ route, navigation }) {
  const { moto } = route.params;
  const [precio, setPrecio] = useState(String(moto.precio));
  const [kilometraje, setKilometraje] = useState(String(moto.kilometraje));
  const [estadoLlantas, setEstadoLlantas] = useState(moto.estado_llantas);
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const p = parseFloat(precio.replace(/\D/g, ''));
    const k = parseFloat(kilometraje.replace(/\D/g, ''));
    if (!p || !k) {
      Alert.alert('Datos incompletos', 'Ingresa precio y kilometraje válidos.');
      return;
    }
    setResultado(calcularDepreciacion(p, k, estadoLlantas));
  };

  const nivelColor = { bajo: colors.success, medio: '#FF9F0A', alto: colors.danger };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <Text style={styles.label}>CALCULADORA DE DEPRECIACIÓN</Text>
        <Text style={styles.titulo}>{moto.marca} {moto.modelo}</Text>
        <Text style={styles.sub}>{moto.año} · {moto.cilindrada}</Text>

        {/* Formulario */}
        <View style={styles.card}>
          <Text style={styles.seccionLabel}>DATOS DE ENTRADA</Text>

          <Text style={styles.campoLabel}>Precio (COP)</Text>
          <TextInput
            style={styles.input}
            value={precio}
            onChangeText={setPrecio}
            keyboardType="numeric"
            placeholder="Ej: 9500000"
            placeholderTextColor={colors.textMuted}
          />

          <Text style={styles.campoLabel}>Kilometraje</Text>
          <TextInput
            style={styles.input}
            value={kilometraje}
            onChangeText={setKilometraje}
            keyboardType="numeric"
            placeholder="Ej: 18000"
            placeholderTextColor={colors.textMuted}
          />

          <Text style={styles.campoLabel}>Estado de llantas</Text>
          <View style={styles.toggleRow}>
            {['bueno', 'desgastado'].map((op) => (
              <TouchableOpacity
                key={op}
                style={[styles.toggleBtn, estadoLlantas === op && styles.toggleActivo]}
                onPress={() => setEstadoLlantas(op)}
              >
                <Text style={[styles.toggleTexto, estadoLlantas === op && styles.toggleTextoActivo]}>
                  {op.charAt(0).toUpperCase() + op.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.boton} onPress={calcular}>
            <Text style={styles.botonTexto}>Calcular Depreciación</Text>
          </TouchableOpacity>
        </View>

        {/* Resultado */}
        {resultado && (
          <View style={styles.card}>
            <Text style={styles.seccionLabel}>RESULTADO</Text>

            <View style={styles.precioBloque}>
              <Text style={styles.precioLabel}>VALOR DEPRECIADO</Text>
              <Text style={styles.precioFinal}>{formatCOP(resultado.precioFinal)}</Text>
              <Text style={styles.precioOriginal}>Original: {formatCOP(resultado.precioOriginal)}</Text>
            </View>

            <FilaDesglose label="Depreciación por km" valor={`-${formatCOP(resultado.depreciacionKm)}`} color={colors.danger} />
            {resultado.depreciacionLlantas > 0 && (
              <FilaDesglose label="Descuento llantas" valor={`-${formatCOP(resultado.depreciacionLlantas)}`} color={colors.danger} />
            )}
            <FilaDesglose label="Depreciación total" valor={`-${resultado.porcentajeDepreciacion}%`} color={colors.danger} bold />

            <View style={[styles.riesgo, { borderColor: nivelColor[resultado.nivelRiesgo] }]}>
              <Text style={styles.seccionLabel}>RIESGO MECÁNICO</Text>
              <Text style={[styles.riesgoValor, { color: nivelColor[resultado.nivelRiesgo] }]}>
                {resultado.nivelRiesgo.toUpperCase()}
              </Text>
            </View>

            {resultado.alertas.map((a, i) => (
              <View key={i} style={[styles.alerta, { borderLeftColor: a.tipo === 'peligro' ? colors.danger : '#FF9F0A' }]}>
                <Text style={styles.alertaTexto}>⚠ {a.mensaje}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function FilaDesglose({ label, valor, color, bold }) {
  return (
    <View style={fila.row}>
      <Text style={fila.label}>{label}</Text>
      <Text style={[fila.valor, { color }, bold && { fontWeight: '700' }]}>{valor}</Text>
    </View>
  );
}

const fila = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { ...typography.body },
  valor: { fontFamily: 'monospace', fontSize: 14, fontWeight: '600' },
});

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.md, paddingBottom: 60 },
  backBtn: { marginBottom: spacing.md },
  backText: { ...typography.body, color: colors.accent },
  label: { ...typography.label, marginBottom: 4 },
  titulo: { ...typography.h1, marginBottom: 4 },
  sub: { ...typography.body, marginBottom: spacing.lg },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.border },
  seccionLabel: { ...typography.label, marginBottom: spacing.md },
  campoLabel: { ...typography.body, fontWeight: '600', marginBottom: spacing.xs },
  input: { backgroundColor: colors.surfaceAlt, borderRadius: radius.md, padding: spacing.md, color: colors.textPrimary, fontFamily: 'monospace', fontSize: 16, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md },
  toggleRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  toggleBtn: { flex: 1, paddingVertical: 10, borderRadius: radius.md, alignItems: 'center', backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  toggleActivo: { backgroundColor: colors.accent, borderColor: colors.accent },
  toggleTexto: { ...typography.body, fontWeight: '600' },
  toggleTextoActivo: { color: '#000000', fontWeight: '700' },
  boton: { backgroundColor: colors.accent, borderRadius: radius.md, paddingVertical: spacing.md, alignItems: 'center', marginTop: spacing.xs },
  botonTexto: { fontSize: 15, fontWeight: '700', color: '#000000' },
  precioBloque: { alignItems: 'center', paddingVertical: spacing.lg, backgroundColor: colors.surfaceAlt, borderRadius: radius.md, marginBottom: spacing.md },
  precioLabel: { ...typography.label, marginBottom: 4 },
  precioFinal: { fontFamily: 'monospace', fontSize: 28, fontWeight: '700', color: colors.accent },
  precioOriginal: { ...typography.body, marginTop: 6, color: colors.textMuted },
  riesgo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, borderRadius: radius.md, borderWidth: 2, marginTop: spacing.md, marginBottom: spacing.md, backgroundColor: colors.surfaceAlt },
  riesgoValor: { fontFamily: 'monospace', fontSize: 18, fontWeight: '700' },
  alerta: { borderLeftWidth: 4, paddingLeft: spacing.md, paddingVertical: spacing.sm, marginBottom: spacing.sm, backgroundColor: colors.surfaceAlt, borderRadius: radius.sm },
  alertaTexto: { ...typography.body },
});
