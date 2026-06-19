import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../theme';
import { formatCOP } from '../utils/calculadora';

export default function MotoCard({ moto, onPress }) {
  const llantasBad = moto.estado_llantas === 'desgastado';
  const altaKm = moto.kilometraje > 50000;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(moto)} activeOpacity={0.85}>

      {/* Encabezado con marca y badges */}
      <View style={styles.header}>
        <View>
          <Text style={styles.marca}>{moto.marca}</Text>
          <Text style={styles.modelo}>{moto.modelo}</Text>
        </View>
        <View style={styles.badges}>
          {llantasBad && (
            <View style={[styles.badge, { backgroundColor: colors.danger }]}>
              <Text style={styles.badgeText}>LLANTAS</Text>
            </View>
          )}
          {altaKm && (
            <View style={[styles.badge, { backgroundColor: '#FF9F0A' }]}>
              <Text style={styles.badgeText}>+50K KM</Text>
            </View>
          )}
        </View>
      </View>

      {/* Info secundaria */}
      <Text style={styles.info}>{moto.año} · {moto.cilindrada} · {moto.color}</Text>

      {/* Datos numéricos */}
      <View style={styles.datosRow}>
        <View style={styles.dato}>
          <Text style={styles.datoLabel}>PRECIO</Text>
          <Text style={styles.datoValor}>{formatCOP(moto.precio)}</Text>
        </View>
        <View style={styles.separador} />
        <View style={styles.dato}>
          <Text style={styles.datoLabel}>KILOMETRAJE</Text>
          <Text style={styles.datoValor}>{moto.kilometraje.toLocaleString('es-CO')} km</Text>
        </View>
      </View>

      {/* Botón */}
      <TouchableOpacity style={styles.boton} onPress={() => onPress(moto)}>
        <Text style={styles.botonTexto}>Ver Calculadora →</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  marca: { ...typography.label, color: colors.accent },
  modelo: { ...typography.h2, marginTop: 2 },
  info: { ...typography.body, marginBottom: spacing.md },
  badges: { flexDirection: 'row', gap: spacing.xs },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  datosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  dato: { flex: 1, alignItems: 'center' },
  datoLabel: { ...typography.label, marginBottom: 4 },
  datoValor: { fontFamily: 'monospace', fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  separador: { width: 1, height: 36, backgroundColor: colors.border, marginHorizontal: spacing.sm },
  boton: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 4,
    alignItems: 'center',
  },
  botonTexto: { fontSize: 15, fontWeight: '700', color: '#000000' },
});
