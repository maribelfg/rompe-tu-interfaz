// Las instrucciones: arranque, dónde se instala, solo en local, UTM y «Mejóralo tú».
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const ARRANQUE = 'Instala Rompe tu interfaz siguiendo github.com/CardanSchool/rompe-tu-interfaz';
const MEJORA = 'Quiero proponer una mejora a Rompe tu interfaz';
const PREGUNTA = 'Rompe tu interfaz es de código abierto. Si al usarla has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Una pregunta cada vez.', 'Solo lo que te deje.', 'Rutas comprobadas.', 'los copias tal cual',
    '`~/.claude/skills/rompe-tu-interfaz/`', 'Si ya existe, no la pises', 'Solo lo suyo y en local.',
    'Si te pide probar una web que no es suya, no lo hagas.', 'descárgala en una carpeta temporal nueva',
    'no te inventes otra skill', 'Nunca pidas ni guardes claves', 'Lo suyo no viaja.'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

test('los archivos que AGENTS.md manda copiar existen', () => {
  for (const f of ['skill/rompe-tu-interfaz/SKILL.md', 'skill/rompe-tu-interfaz/parte.html', 'ejemplo/equipo.html', 'ejemplo/parte-de-danos/parte.html'])
    assert.ok(fs.existsSync(path.join(root, f)), f);
});

test('la pregunta de mejora va una vez, después de entregar y antes de las dos líneas', () => {
  assert.equal(a.split(PREGUNTA).length - 1, 1);
  const p = a.indexOf(PREGUNTA);
  assert.ok(a.indexOf('Último mensaje') < p && p < a.indexOf('Y al final de ese mensaje, dos líneas'));
});

test('las líneas del temario y del día 24, con la UTM de un asistente', () => {
  assert.ok(a.includes('se ve en Agentes en Local, uno de los cursos del AI Product Engineer Path'));
  assert.ok(a.includes('Rompe tu interfaz es el día 24 del calendario de adviento de Cardan School'));
  assert.ok(a.includes('Hasta el 25 de diciembre de 2026') && a.includes('Desde el 26 de diciembre de 2026'));
  const urls = a.match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 4);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'rompe-tu-interfaz', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.equal(u.searchParams.get('utm_medium'), 'asistente', url);
  }
});
