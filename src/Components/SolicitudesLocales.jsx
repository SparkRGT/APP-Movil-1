import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSolicitudes } from '../Context/SolicitudesContext';
import RegistrarSolicitud from './RegistrarSolicitud';
import ListaSolicitudes from './ListaSolicitudes';

export default function SolicitudesLocales() {
  const [solicitudEditando, setSolicitudEditando] = useState(null);
  const { cargando, error, recargarSolicitudes } = useSolicitudes();

  const finalizarEdicion = () => setSolicitudEditando(null);

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Solicitudes</Text>
      {cargando ? (
        <View style={styles.estado}>
          <ActivityIndicator color="#087e85" />
          <Text style={styles.textoEstado}>Cargando solicitudes…</Text>
        </View>
      ) : error ? (
        <View style={styles.estado}>
          <Text style={styles.error}>{error}</Text>
          <Pressable style={styles.botonReintentar} onPress={recargarSolicitudes}>
            <Text style={styles.textoBoton}>Reintentar</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <RegistrarSolicitud
            solicitudEditando={solicitudEditando}
            onGuardado={finalizarEdicion}
            onCancelar={finalizarEdicion}
          />
          <ListaSolicitudes
            onEditar={setSolicitudEditando}
            onSolicitudEliminada={(id) => {
              if (solicitudEditando?.id === id) finalizarEdicion();
            }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: 18, backgroundColor: '#f3f7fa' },
  titulo: { fontSize: 23, fontWeight: 'bold', marginBottom: 10 },
  estado: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  textoEstado: { color: '#555' },
  error: { color: '#b42318', textAlign: 'center' },
  botonReintentar: { backgroundColor: '#087e85', padding: 12, borderRadius: 8 },
  textoBoton: { color: 'white', fontWeight: 'bold' },
});
