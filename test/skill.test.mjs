// La skill: formato válido, las 13 pruebas en orden, los estados y las reglas que no se pueden perder.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'skill', 'rompe-tu-interfaz');
const md = fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8');
const plano = (t) => t.replace(/\s+/g, ' ');
const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
const campo = (k) => (fm[1].match(new RegExp(`^${k}: (.+)$`, 'm')) || [])[1];

test('cabecera de skill: name igual que su carpeta y description con cuándo usarla', () => {
  assert.ok(fm, 'empieza con la cabecera entre ---');
  assert.equal(campo('name'), 'rompe-tu-interfaz');
  const d = campo('description');
  assert.ok(d && d.length <= 1024, `description de ${d && d.length} caracteres`);
  for (const t of ['rompe mi interfaz', 'intenta romper mi prototipo', 'parte de daños']) assert.ok(d.includes(t), t);
});

test('la carpeta lleva SKILL.md y parte.html, y la skill no lleva enlaces ni la publicidad de Cardan School', () => {
  assert.deepEqual(fs.readdirSync(dir).sort(), ['SKILL.md', 'parte.html']);
  assert.ok(!/https?:\/\//.test(md));
  assert.ok(!md.toLowerCase().includes('cardan'));
});

test('las 13 pruebas, en orden', () => {
  const nombres = ['Nombre larguísimo', 'Palabra sin espacios', 'Emojis y acentos', 'Etiquetas como texto', 'Una sola palabra o nada',
    'Lista vacía', 'Uno solo', 'Quinientos', 'Números raros', 'Cargando', 'Error', 'Móvil estrecho', 'Instrucciones coladas'];
  let desde = 0;
  nombres.forEach((n, i) => {
    const p = md.indexOf(`${i + 1}. **${n}:**`, desde);
    assert.ok(p > desde, `falta o está fuera de orden: ${n}`);
    desde = p;
  });
});

test('los estados del parte son los de la página', () => {
  const html = fs.readFileSync(path.join(dir, 'parte.html'), 'utf8');
  for (const e of ['aguanta', 'dobla', 'rompe', 'falta', 'noaplica']) {
    assert.ok(md.includes('`' + e + '`'), `SKILL.md: ${e}`);
    assert.ok(html.includes(`  ${e}: [`), `parte.html: ${e}`);
  }
});

test('reglas que no se pueden perder', () => {
  const p = plano(md);
  for (const t of ['Solo lo suyo y en local.', 'Nunca en producción, con datos de usuarios reales', 'Su código no se toca.',
    'lo deshaces al acabar', 'No arreglas nada salvo que te lo pida', 'No envías nada.', 'Honesto con cómo lo has visto.',
    'no lo vendas como probado', 'cambia solo el bloque `PARTE`', 'las tres que arreglarías primero', 'No digas «probado» si solo has leído el código.', 'solo si la pantalla tiene una función con IA',
    'una prueba que pasa no es una garantía', 'no intentes sacarle secretos'])
    assert.ok(p.includes(t), `falta «${t}»`);
});
