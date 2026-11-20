import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import * as SQLite from 'expo-sqlite';

const SolicitudesContext = createContext(null);
const CONSULTA_SOLICITUDES = 'SELECT * FROM solicitudes ORDER BY id DESC';

export function SolicitudesProvider({ children }) {
  const [db, setDb] = useState(null);
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const activo = useRef(true);

  const inicializarBase = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const conexion = await SQLite.openDatabaseAsync('solicitudes.db');
      await conexion.execAsync(`
        CREATE TABLE IF NOT EXISTS solicitudes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          asunto TEXT NOT NULL,
          descripcion TEXT NOT NULL,
          sincronizado INTEGER NOT NULL DEFAULT 0
        );
      `);
      const filas = await conexion.getAllAsync(CONSULTA_SOLICITUDES);
      if (activo.current) {
        setDb(conexion);
        setSolicitudes(filas);
      }
    } catch (err) {
      console.error('No se pudo inicializar SQLite para solicitudes:', err);
      if (activo.current) setError('No se pudieron cargar las solicitudes guardadas.');
    } finally {
      if (activo.current) setCargando(false);
    }
  }, []);

  useEffect(() => {
    activo.current = true;
    inicializarBase();
    return () => {
      activo.current = false;
    };
  }, [inicializarBase]);

  const agregarSolicitud = useCallback(async ({ asunto, descripcion }) => {
    if (!db) throw new Error('La base de datos todavía no está disponible.');
    const asuntoLimpio = asunto.trim();
    const descripcionLimpia = descripcion.trim();
    if (!asuntoLimpio || !descripcionLimpia) {
      throw new Error('Complete el asunto y la descripción.');
    }

    await db.runAsync(
      'INSERT INTO solicitudes (asunto, descripcion, sincronizado) VALUES (?, ?, 0)',
      asuntoLimpio,
      descripcionLimpia
    );
    const filas = await db.getAllAsync(CONSULTA_SOLICITUDES);
    setSolicitudes(filas);
  }, [db]);

  const actualizarSolicitud = useCallback(async (id, { asunto, descripcion }) => {
    if (!db) throw new Error('La base de datos todavía no está disponible.');
    const asuntoLimpio = asunto.trim();
    const descripcionLimpia = descripcion.trim();
    if (!asuntoLimpio || !descripcionLimpia) {
      throw new Error('Complete el asunto y la descripción.');
    }

    await db.runAsync(
      'UPDATE solicitudes SET asunto = ?, descripcion = ?, sincronizado = 0 WHERE id = ?',
      asuntoLimpio,
      descripcionLimpia,
      id
    );
    const filas = await db.getAllAsync(CONSULTA_SOLICITUDES);
    setSolicitudes(filas);
  }, [db]);

  const eliminarSolicitud = useCallback(async (id) => {
    if (!db) throw new Error('La base de datos todavía no está disponible.');
    await db.runAsync('DELETE FROM solicitudes WHERE id = ?', id);
    setSolicitudes((actuales) => actuales.filter((solicitud) => solicitud.id !== id));
  }, [db]);

  const recargarSolicitudes = useCallback(async () => {
    if (!db) {
      await inicializarBase();
      return;
    }
    setCargando(true);
    setError('');
    try {
      const filas = await db.getAllAsync(CONSULTA_SOLICITUDES);
      setSolicitudes(filas);
    } catch (err) {
      console.error('No se pudieron leer las solicitudes:', err);
      setError('No se pudieron cargar las solicitudes guardadas.');
    } finally {
      setCargando(false);
    }
  }, [db, inicializarBase]);

  const valor = useMemo(() => ({
    solicitudes,
    cargando,
    error,
    agregarSolicitud,
    actualizarSolicitud,
    eliminarSolicitud,
    recargarSolicitudes,
  }), [
    solicitudes,
    cargando,
    error,
    agregarSolicitud,
    actualizarSolicitud,
    eliminarSolicitud,
    recargarSolicitudes,
  ]);

  return <SolicitudesContext.Provider value={valor}>{children}</SolicitudesContext.Provider>;
}

export function useSolicitudes() {
  const contexto = useContext(SolicitudesContext);
  if (!contexto) throw new Error('useSolicitudes debe usarse dentro de SolicitudesProvider.');
  return contexto;
}
