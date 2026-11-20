import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSolicitudes } from '../Context/SolicitudesContext';

export default function ListaSolicitudes({ onEditar, onSolicitudEliminada }) {
  const { solicitudes, eliminarSolicitud } = useSolicitudes();
  const pendientes = solicitudes.filter((solicitud) => solicitud.sincronizado === 0).length;

  const confirmarEliminacion = (solicitud) => {
    Alert.alert('Eliminar solicitud', '¿Desea eliminar este registro local?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          try {
            await eliminarSolicitud(solicitud.id);
            onSolicitudEliminada(solicitud.id);
          } catch (error) {
            Alert.alert('No se pudo eliminar', error.message || 'Inténtelo nuevamente.');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.contenedor}>
      <View style={styles.resumen}>
        <Text style={styles.total}>Total de solicitudes: {solicitudes.length}</Text>
        <Text style={styles.pendientes}>Pendientes de sincronizar: {pendientes}</Text>
      </View>
      <FlatList
        style={styles.lista}
        data={solicitudes}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
        ListEmptyComponent={<Text style={styles.vacio}>No existen solicitudes guardadas.</Text>}
        renderItem={({ item }) => (
          <View style={styles.tarjeta}>
            <Text style={styles.negrita}>{item.asunto}</Text>
            <Text>{item.descripcion}</Text>
            <Text>Estado: {item.sincronizado === 0 ? 'Pendiente' : 'Sincronizado'}</Text>
            <View style={styles.acciones}>
              <Pressable onPress={() => onEditar(item)} accessibilityRole="button">
                <Text style={styles.accion}>Editar</Text>
              </Pressable>
              <Pressable onPress={() => confirmarEliminacion(item)} accessibilityRole="button">
                <Text style={styles.eliminar}>Eliminar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, minHeight: 120 },
  resumen: { gap: 4, marginBottom: 10 },
  total: { fontWeight: '600', marginBottom: 10, fontVariant: ['tabular-nums'] },
  pendientes: { color: '#555', fontVariant: ['tabular-nums'] },
  lista: { flex: 1 },
  vacio: { color: '#666', paddingVertical: 12 },
  tarjeta: { backgroundColor: 'white', padding: 12, borderRadius: 8, marginBottom: 10, gap: 6 },
  negrita: { fontWeight: 'bold', fontSize: 16 },
  acciones: { flexDirection: 'row', gap: 22, marginTop: 4 },
  accion: { color: '#087e85', fontWeight: 'bold' },
  eliminar: { color: '#b42318', fontWeight: 'bold' },
});
