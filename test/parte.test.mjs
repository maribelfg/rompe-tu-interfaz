// La página del parte: pequeña, sin nada de internet, sin HTML de nadie, y el ejemplo es la misma página con su PARTE.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plantilla = rd('skill/rompe-tu-interfaz/parte.html');
const ejemplo = rd('ejemplo/parte-de-danos/parte.html');
const BLOQUE = /const PARTE = \{[\s\S]*?\n\};/;
const parte = (html) => new Function(`return ${html.match(BLOQUE)[0].replace(/^const PARTE = /, '').replace(/;$/, '')}`)();

test('un solo archivo de 16 KB como mucho', () => {
  for (const [f, html] of [['plantilla', plantilla], ['ejemplo', ejemplo]]) assert.ok(Buffer.byteLength(html) <= 16 * 1024, f);
});

test('no carga nada de internet ni envía nada', () => {
  assert.doesNotMatch(plantilla, /<(script|link|img|iframe)[^>]+(src|href)=["']?https?:/i);
  assert.doesNotMatch(plantilla, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket)\b/);
  const fuera = plantilla.match(/https?:\/\/[^\s"'<>)`]+/g).filter((u) => !u.startsWith('https://www.cardanschool.com/es?'));
  assert.deepEqual(fuera, []);
});

test('las capturas solo pueden ser archivos de capturas/', () => {
  assert.ok(plantilla.includes('const CAPTURA = /^capturas\\/[\\w.-]+\\.(png|jpe?g|webp)$/i;'));
});

test('nada se pone como HTML', () => {
  assert.doesNotMatch(plantilla, /innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
});

test('el pie, sin cambiar, con su UTM', () => {
  assert.ok(plantilla.includes('Hecho con Rompe tu interfaz · Cardan School · <a href="https://www.cardanschool.com/es?utm_source=rompe-tu-interfaz&amp;utm_medium=parte&amp;utm_campaign=adviento-2026">www.cardanschool.com</a>'));
});

test('el parte de ejemplo es la plantilla con otro bloque PARTE, y sus capturas existen', () => {
  assert.equal(ejemplo.replace(BLOQUE, ''), plantilla.replace(BLOQUE, ''));
  const p = parte(ejemplo);
  assert.equal(p.pruebas.length, 13);
  assert.deepEqual(p.pruebas.map((x) => x.n), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
  for (const x of p.pruebas) {
    assert.ok(['aguanta', 'dobla', 'rompe', 'falta', 'noaplica'].includes(x.estado), `${x.n}: ${x.estado}`);
    assert.ok(['probado', 'codigo'].includes(x.como), `${x.n}: ${x.como}`);
    if (x.captura) assert.ok(fs.existsSync(path.join(root, 'ejemplo/parte-de-danos', x.captura)), x.captura);
  }
});

test('la pantalla de ejemplo lleva sus datos en el bloque EQUIPO', () => {
  assert.match(rd('ejemplo/equipo.html'), /const EQUIPO = \[[\s\S]*?\n\];/);
});
