# Guía — Práctica 3.3 · Integración con una API externa real

Materia: Aplicaciones Móviles Híbridas  
Grupo: Grupo 7  
Cierre: 04/12/2026 19:14  
Tarea: https://aulavirtualmoodle.uleam.edu.ec/mod/assign/view.php?id=619659

Esta guía no implementa la pantalla. Sirve para hacerla en el orden que pide la consigna.

## Qué hay que lograr

Integrar una API pública en la app y mostrar lo que devuelve. El endpoint de práctica es:

`https://jsonplaceholder.typicode.com/posts?_limit=5`

Cada registro trae `userId`, `id`, `title` y `body`. Con `_limit=5` llegan exactamente cinco publicaciones.

Entregable: código fuente y capturas de los registros cargados y del manejo de errores.

## Dónde encaja en esta app

La navegación no usa Expo Router. `App.js` elige la pantalla con `pantallaActual` y `MenuInferior` cambia ese valor.

Archivo nuevo, con el nombre que pide la consigna:

`src/Screen/PublicacionesAPI.jsx`

Para verla hay que:

1. Importarla en `App.js`.
2. Mostrarla cuando `pantallaActual === 'publicaciones'`.
3. Agregar un botón en `src/Components/menuInferior.jsx` que llame `setPantallaActual('publicaciones')`.

## Pantalla

Un solo componente, consulta con `fetch()` (sin librerías extra) y tres estados mutuamente claros:

| Estado | Cuándo | Qué se ve |
|---|---|---|
| Carga | La petición está en curso | Indicador de carga y un texto breve |
| Éxito | La respuesta es correcta y hay datos | Lista con los cinco registros |
| Error | No hay red, el servidor no responde o la respuesta no es válida | Mensaje de error y la opción de reintentar |

El botón **Volver a consultar** debe existir en éxito y en error. Al pulsarlo se repite la misma petición y se vuelve a mostrar la carga.

## Orden de la consulta

1. Al entrar a la pantalla, y cada vez que se pulse el botón, poner el estado en carga y limpiar el error anterior.
2. Llamar `fetch` con la URL exacta de la consigna.
3. Si `response.ok` es falso, lanzar un error (un 404 o un 500 no deben verse como éxito).
4. Convertir el cuerpo con `response.json()`.
5. Guardar el arreglo y pasar a éxito.
6. Cualquier fallo de red cae en `catch`: guardar el mensaje y pasar a error. No dejar el indicador de carga girando.

En la lista mostrar, por cada publicación, el `id`, el `title` y el `body`.

## Cómo simular la falla de conexión

Hace falta una captura en la que la app muestre el estado de error, no una pantalla en blanco.

Forma recomendada para la evidencia:

1. Cargar primero las cinco publicaciones y tomar la captura de éxito.
2. En el teléfono o emulador, activar el modo avión (o desconectar los datos y el Wi-Fi).
3. Pulsar **Volver a consultar**.
4. `fetch` debe fallar, el `catch` debe pintar el mensaje y el botón debe seguir visible.
5. Tomar esa captura.
6. Quitar el modo avión y volver a consultar para comprobar que regresa al estado de éxito.

Otra forma válida, si no se puede cortar la red: cambiar temporalmente la URL por un host que no exista (por ejemplo `https://api-inexistente.invalid/posts`), tomar la captura del error y dejar otra vez la URL de la consigna antes de entregar.

## Cómo explicarlo para el proyecto

En el informe, un párrafo basta. Esta app ya tiene catálogo, carrito y solicitudes con datos locales. La misma pantalla puede cambiar de URL y de campos para leer un recurso real del proyecto, por ejemplo el catálogo de productos o el listado de solicitudes, manteniendo carga, éxito, error y el botón de reintento. Lo que cambia es el endpoint y qué se pinta en cada fila; el flujo de la consulta se queda igual.

## Capturas que hay que guardar

1. Lista con las cinco publicaciones cargadas (título y cuerpo visibles).
2. Estado de error tras la falla de conexión, con el mensaje y el botón de reintento.
3. Opcional: el indicador de carga, si se alcanza a ver.

## Checklist antes de entregar

- [ ] El archivo se llama `PublicacionesAPI.jsx`.
- [ ] La URL es exactamente `https://jsonplaceholder.typicode.com/posts?_limit=5`.
- [ ] La consulta usa `fetch()`.
- [ ] Se ven los cinco registros.
- [ ] Hay estado de carga, de éxito y de error.
- [ ] El botón vuelve a consultar.
- [ ] Hay una captura del error de conexión y el código entregado usa de nuevo la URL buena.
- [ ] El texto explica cómo adaptar esto a un dato real del proyecto (catálogo o solicitudes).
