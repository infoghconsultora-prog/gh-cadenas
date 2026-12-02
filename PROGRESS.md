# Progreso

## 14/11/2026 — v1.2.2 PUBLICADA
- App: https://infoghconsultora-prog.github.io/gh-cadenas/ (repo infoghconsultora-prog/gh-cadenas, GitHub Pages).
- Backend: Apps Script «GH Cadenas Backend» en info.ghconsultora (scriptId 1ByZDF2k9TDoblFKHdj122C6feSHHWbTlCORpeE2FcaBUpr0jpE1EzVoA),
  implementación AKfycbwqj4wAPmFieuKLWY3Ac7eN4zZPt5lTuFVpo5rwiQmguK9rMCVpYbn3diSmDW5SAaVfVQ. Cambios: `./desplegar.sh "mensaje"`.
  `prepararTodo()` ya corrido (planilla índice y carpeta en el Drive de info; IDs en las propiedades del script).
- Seguimiento de Mediciones: paso 7 «Ejecución» tiene el botón que abre GH Cadenas en ese servicio.

Probado en vivo con la cuenta info: lee los servicios y equipos reales; guardar, subir, sincronizar a otro dispositivo, firmar, cerrar,
reabrir y borrar (con una cadena suelta de prueba, ya borrada). La entrega a Seguimiento usa el mismo pedido que el panel
(subirArchivoPaso, destino ccCompletadas, tipo = medición del servicio); no se probó con un servicio real para no ensuciar sus carpetas.

Notas: el ingreso de Google y la autorización de permisos abren ventanas emergentes; en el navegador integrado las tiene que tocar Felipe.

## 18/11/2026 — v1.5.0
- PDF «Original» (igual a la 2.ª hoja del Excel de cada CC) además del «Compacto»; elección en la cadena.
- Base de empresas (backend @3): hoja Empresas + Ambiental + semilla de informes; aprende de CC cerradas.
- UV con las 8 posiciones fijas, listas desplegables, calendario y fechas a ancho completo, rótulo único sin «Proyecto».
- El service worker revalida siempre (no sirve copias viejas del navegador).

## 18/11/2026 — v1.6.0 (revisión con las reglas de /nueva-webapp)
- Siempre se entra con Google; sin señal solo con ingreso de las últimas 24 h; sesión vencida con señal → vuelve al ingreso.
- Botón «Salir» (como Seguimiento Ambiental): borra lo bajado del servidor y desactiva el ingreso automático; lo no subido queda.
- Flecha en listas desplegables; fecha por defecto = día de creación; guardado al cerrar la pestaña (pagehide).
- Chequeos: check-shell OK, probar-offline OK, 375 px claro, CSP, sin innerHTML con datos, backend valida iss/aud/email_verified/exp + lista blanca.

## PENDIENTE (18/11/2026) — cadenas sueltas: elegir carpeta en 1. INFORMES
- HECHO, SIN DESPLEGAR: gh-cadenas-backend/Code.gs tiene listarCarpetas_, crearCarpeta_ y guardarEnCarpeta_ (INFORMES_ID 1N0lloh4…; solo dentro de INFORMES, nunca pisa ni borra). Sintaxis OK, sin pruebas.
- FALTA:
  - prueba con mocks (carpetas con getParents encadenados);
  - en app.js, entregar(): si C.servicio está vacío, abrir un selector con migas de pan, lista de subcarpetas, buscador, «Nueva carpeta» y «Guardar acá»;
  - después llamar guardarEnCarpeta → pdfUrl → cerrarCadena con nombre = PDF final + « - datos.json»;
  - sumar listarCarpetas a LECTURAS en backend.js;
  - ./desplegar.sh, subir VERSION del SW, probar a 375 px claro/oscuro y publicar.

## 19/11/2026 — v1.7.0: firma a distancia
- «Mandar a firmar» en la firma del cliente: enlace firmar.html#c=<código 96 hex> para WhatsApp/mail (menú compartir del teléfono o WhatsApp/mail/copiar).
- Backend: crearPedidoFirma/anularPedidoFirma (con login) y verPedidoFirma/firmarPedido (públicas, solo con el código). Se guarda la huella SHA-256, vence a los 7 días, una sola vez, límite de intentos. La firma queda con remota:true y no se pierde si el teléfono guarda una versión sin ella (firmada_remota_<id>).
- La app revisa sola en cada sincronización si ya firmó («¿Ya firmó?» para mirar a mano).

## v1.8.0 (20/11/2026) — empresas
- `empresas.js`: base tomada de los informes reales de 1. INFORMES (19 empresas, todas con datos; CINCA S.A. planta Rawson y CINCA S.A. (Veladero) aparte) con `alias` para los nombres cortos de Seguimiento («Salentein», «SCOP», «Milicic», «LIEBHERR»…). La misma lista está en Code.gs (SEMILLA_EMP, deploy @7) y en GH Informes (datos/empresas_semilla.json).
- Los datos de los informes mandan sobre lo aprendido; lo de Ambiental sin ningún dato ya no entra a la lista; los nombres de Seguimiento que son una empresa de la base no se repiten en blanco.
- Elegir o escribir «Salentein» deja la razón social completa y carga CUIT, dirección, localidad, CP y provincia.
- Regenerar la base: `python3 ~/Developer/gh-informes/herramientas/extraer_empresas.py salida.json` (lee los Word del Drive, tarda ~10 min la primera vez) y curar a mano empresas.js.

## v1.9.0 (30/11/2026)
- Firmas mucho más grandes en el PDF original y en el compacto (pedido de Felipe: que se vean grandes aunque se salgan del casillero). Nombre y fecha quedan debajo de la firma.

## 02/12/2026 — v1.10.0 (HECHO Y PROBADO EN LOCAL, SIN PUBLICAR): cargar contaminantes químicos más rápido
Pedido de Felipe (muchas mediciones iguales salvo el contaminante, p. ej. 9 metales en un solo filtro):
- «Agregar corrida»: toma la última muestra como base y crea una fila por contaminante elegido (paquetes Metales, BTEX, Polvo y sílice, Gases de lectura directa + «otros»; recuerda la selección de cada paquete). Si la fila base todavía no tiene contaminante, es la primera de la corrida.
- Temperatura y presión del encabezado: toda fila sin las suyas las hereda (se ve «↑ valor» en el casillero vacío; en el PDF y en `datos.json` ya salen completas). Solo químicos.
- «Clonar» en cada tarjeta (con más de una fila): se eligen qué datos copiar y a qué filas; opción de no pisar lo ya cargado; «Deshacer» en el aviso. Sirve para una cadena ya armada.
- La fila muestra el contaminante en su resumen (en químicos). sw VERSION 1.10.0.
Probado en el navegador (modo `?demo`, 375 px): corrida de 10, herencia en `datos.json`, clonar a 9 filas y deshacer. pruebas pdf y backend pasan.

## 02/12/2026 — v1.10.1: PDF «Original» de contaminantes químicos aprovecha toda la hoja
Pedido de Felipe: quedaba un borde blanco abajo. Ahora la plantilla agrega filas de datos hasta llenar la hoja (12 → 18 por hoja), queda centrada (mismo margen arriba y abajo) y sigue en la hoja siguiente. Solo químicos (`llenarAlto` en `pdf-original.js`); el resto de las cadenas no cambia. Prueba: `node pruebas/quimicos-original.mjs <salida> [filas]`. Probado en local; SIN PUBLICAR hasta confirmar.

## 02/12/2026 — v1.10.2: presión de cada fila en mmHg (contaminantes químicos)
Pedido de Felipe: el rótulo sigue en hPa, pero cada ítem medido va en milímetros de mercurio. El campo de la fila pasa a `presion_mmhg` (unidad mmHg); las filas heredan la presión del encabezado convertida (hPa × 0,750064). El PDF original la escribe tal cual (una cadena vieja con `presion` en hPa se convierte). GH Informes (local y online) leen `presion_mmhg`. Probado en local; SIN PUBLICAR hasta confirmar.

## 02/12/2026 — v1.10.3: «Copiar T° y presión a todas las mediciones» (contaminantes químicos)
Pedido de Felipe: la temperatura y la presión del encabezado no se veían pasadas a las filas (solo había una sugerencia en gris). Ahora, debajo de T/HR/P del encabezado, un botón las escribe en TODAS las mediciones con datos (la presión en mmHg), con «Deshacer». La herencia automática de los casilleros vacíos sigue. Probado en local (10 filas); SIN PUBLICAR hasta confirmar.

## 02/12/2026 — v1.10.4: celdas combinadas en el PDF «Original» de contaminantes químicos
Pedido de Felipe: las filas seguidas del mismo lugar de medición (misma muestra, fecha, sector, puesto, tarea, tiempo, frecuencia, temperatura y presión) se combinan en una sola celda (columnas A–I; el contaminante, caudal, tiempo y valor siguen por fila). `fusionar` en el mapa de químicos de `pdf-original.js`. El PDF «Compacto» no cambia.
