export function calcularDepreciacion(precio, kilometraje, estadoLlantas) {
  let precioFinal = precio;
  const alertas = [];
  let nivelRiesgo = 'bajo';

  // Regla 1: -0.05% por cada 1.000 km
  const bloques = Math.floor(kilometraje / 1000);
  const depreciacionKm = precio * 0.0005 * bloques;
  precioFinal -= depreciacionKm;

  // Regla 2: llantas desgastadas → -$800.000
  let depreciacionLlantas = 0;
  if (estadoLlantas === 'desgastado') {
    depreciacionLlantas = 800000;
    precioFinal -= depreciacionLlantas;
    alertas.push({
      tipo: 'advertencia',
      mensaje: 'Llantas para cambio. Se descuentan $800.000 del valor.',
    });
    nivelRiesgo = 'medio';
  }

  // Regla 3: más de 50.000 km → alerta técnico
  if (kilometraje > 50000) {
    alertas.push({
      tipo: 'peligro',
      mensaje: 'Supera los 50.000 km. Se recomienda revisión por técnico antes de comprar.',
    });
    nivelRiesgo = 'alto';
  }

  precioFinal = Math.max(precioFinal, 0);
  const depreciacionTotal = precio - precioFinal;
  const porcentajeDepreciacion = ((depreciacionTotal / precio) * 100).toFixed(2);

  return {
    precioOriginal: precio,
    precioFinal: Math.round(precioFinal),
    depreciacionKm: Math.round(depreciacionKm),
    depreciacionLlantas,
    depreciacionTotal: Math.round(depreciacionTotal),
    porcentajeDepreciacion,
    alertas,
    nivelRiesgo,
  };
}

export function formatCOP(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valor);
}
