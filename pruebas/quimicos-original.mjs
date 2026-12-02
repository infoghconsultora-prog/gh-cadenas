// PDF «Original» de contaminantes químicos con muchas filas (para ver cuántas entran por hoja).  node pruebas/quimicos-original.mjs <salida> [filas]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const salida = process.argv[2] || path.join(raiz, 'pruebas', 'salida'), n = Number(process.argv[3] || 30);
fs.mkdirSync(salida, { recursive: true });
globalThis.window = globalThis;
globalThis.atob = (b) => Buffer.from(b, 'base64').toString('binary');
window.PDFLib = require(path.join(raiz, 'vendor', 'pdf-lib.min.js'));
globalThis.fetch = async (u) => ({ arrayBuffer: async () => fs.readFileSync(path.join(raiz, u)) });
for (const f of ['cadenas.js', 'pdf.js', 'plantillas-cc.js', 'pdf-original.js']) (0, eval)(fs.readFileSync(path.join(raiz, f), 'utf8'));
const firma = 'data:image/png;base64,' + fs.readFileSync(path.join(raiz, 'pruebas', 'firma_ejemplo.png')).toString('base64');
const d = Cadenas.def('CC Contaminantes Quimicos');
const nombres = ['Hierro', 'Manganeso', 'Estroncio', 'Plomo', 'Estaño', 'Zinc', 'Cobre', 'Aluminio', 'Cromo', 'Níquel', 'Cadmio', 'Cobalto', 'CO', 'CO2', 'PM10', 'LEL'];
const cad = { id: 'q1', tipo: d.id, hoja: 1, por: 'Prueba', actualizado: Date.now(), observaciones: '',
  rotulo: { empresa: 'EMPRESA DE PRUEBA S.A.', cuit: '30-11111111-1', ubicacion: 'Calle 1', localidad: 'Rawson', provincia: 'San Juan', fecha: '2026-11-19', t: '21', p: '934' },
  tablas: { filas: Array.from({ length: n }, (_, i) => ({ muestra: i < 12 ? 'M1' : '', fecha: '2026-11-19', sector: 'Metalurgia', puesto: 'Soldadura', tarea: 'Soldar', t_exp: '300', frecuencia: 'Diaria',
    habitual: 'SI', contaminante: nombres[i % nombres.length], equipo: 'Bomba Criffer Accura', directa: 'NO', caudal: '3', tiempo: '20' })) }, extras: {},
  firmas: { responsable: { png: firma, nombre: 'Felipe Manrique', cuando: Date.now() }, cliente: { png: firma, nombre: 'Cliente', cuando: Date.now() } } };
const bytes = await PdfOriginal.generar(cad, d);
const doc = await window.PDFLib.PDFDocument.load(bytes);
fs.writeFileSync(path.join(salida, 'quimicos-original.pdf'), bytes);
console.log(n + ' filas -> ' + doc.getPageCount() + ' hojas');
