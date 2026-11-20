import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSolicitudes } from '../Context/SolicitudesContext';

export default function RegistrarSolicitud({ solicitudEditando, onGuardado, onCancelar }) {
  const [asunto, setAsunto] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [guardando, setGuardando] = useState(false);
  const { agregarSolicitud, actualizarSolicitud } = useSolicitudes();

  useEffect(() => {
    setAsunto(solicitudEditando?.asunto ?? '');
    setDescripcion(solicitudEditando?.descripcion ?? '');
  }, [solicitudEditando?.id, solicitudEditando?.asunto, solicitudEditando?.descripcion]);

  const guardar = async () => {
    if (!asunto.trim() || !descripcion.trim()) {
      Alert.alert('Validación', 'Complete el asunto y la descripción.');
      return;
    }

    setGuardando(true);
    try {
      if (solicitudEditando) {
        await actualizarSolicitud(solicitudEditando.id, { asunto, descripcion });
      } else {
        await agregarSolicitud({ asunto, descripcion });
      }
      setAsunto('');
      setDescripcion('');
      onGuardado();
    } catch (error) {
      Alert.alert('No se pudo guardar', error.message || 'Inténtelo nuevamente.');
    } finally {
      setGuardando(false);
    }
  };

  const cancelarEdicion = () => {
    setAsunto('');
    setDescripcion('');
    onCancelar();
  };

  return (
    <View style={styles.formulario}>
      <Text style={styles.subtitulo}>
        {solicitudEditando ? 'Editar solicitud' : 'Registrar solicitud'}
      </Text>
      <TextInput
        style={styles.campo}
        placeholder="Asunto"
        value={asunto}
        onChangeText={setAsunto}
        editable={!guardando}
        returnKeyType="next"
      />
      <TextInput
        style={[styles.campo, styles.descripcion]}
        placeholder="Descripción"
        value={descripcion}
        onChangeText={setDescripcion}
        editable={!guardando}
        multiline
        textAlignVertical="top"
      />
      <View style={styles.acciones}>
        <Pressable
          style={[styles.boton, guardando && styles.deshabilitado]}
          onPress={guardar}
          disabled={guardando}
        >
          <Text style={styles.textoBoton}>
            {guardando ? 'Guardando…' : solicitudEditando ? 'Actualizar solicitud' : 'Agregar solicitud'}
          </Text>
        </Pressable>
        {solicitudEditando ? (
          <Pressable style={styles.botonSecundario} onPress={cancelarEdicion} disabled={guardando}>
            <Text style={styles.textoSecundario}>Cancelar</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formulario: { gap: 8, paddingBottom: 14 },
  subtitulo: { fontSize: 17, fontWeight: '600', color: '#161111' },
  campo: {
    borderWidth: 1,
    borderColor: '#b8c8d0',
    borderRadius: 8,
    padding: 10,
    backgroundColor: 'white',
  },
  descripcion: { minHeight: 64 },
  acciones: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  boton: { backgroundColor: '#087e85', padding: 12, borderRadius: 8 },
  deshabilitado: { opacity: 0.6 },
  textoBoton: { color: 'white', fontWeight: 'bold' },
  botonSecundario: { padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#087e85' },
  textoSecundario: { color: '#087e85', fontWeight: 'bold' },
});
