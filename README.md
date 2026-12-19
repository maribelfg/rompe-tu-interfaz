# Rompe tu interfaz

Tus usuarios no se llaman «Ana Ruiz». Uno tendrá un apellido compuesto, otro un emoji en el nombre y otro 500 tareas.
Esta skill para tu agente prueba tu pantalla o tu prototipo con 13 datos raros antes de que lleguen ellos, y te
entrega un **parte de daños**: lo que aguanta ✅, lo que se dobla 〰️, lo que se rompe 💥 y lo que falta ⬜, con
capturas y un arreglo para cada cosa.

Es el **día 24 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=rompe-tu-interfaz&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu agente (Claude Code, Codex, Antigravity…):

> Instala Rompe tu interfaz siguiendo github.com/CardanSchool/rompe-tu-interfaz

Te la instala y la prueba contigo. A partir de ahí, con tu prototipo abierto en local:

> Rompe mi interfaz: la pantalla de tareas

Para verla sin nada tuyo, abre [`ejemplo/parte-de-danos/parte.html`](ejemplo/parte-de-danos/parte.html): es el parte
de [`ejemplo/equipo.html`](ejemplo/equipo.html), un directorio de equipo frágil a propósito. De 13 pruebas, aguanta
una.

## Las 13 pruebas

| Textos | Cantidades | Estados | Pantalla | IA |
|---|---|---|---|---|
| Nombre larguísimo · Palabra sin espacios · Emojis y acentos · Etiquetas como texto · Una sola palabra o nada | Lista vacía · Uno solo · Quinientos · Números raros | Cargando · Error | Móvil estrecho | Instrucciones coladas (solo si la pantalla tiene IA) |

Si tu agente puede abrir un navegador, prueba de verdad y hace capturas. Si no, lee el código y el parte lo dice
(«visto en el código»).

La idea viene de la skill Break UI de Emil Kowalski, que propone probar la interfaz con nombres largos, emails raros y
listas extensas antes que un usuario. Esta es una versión propia, en español y con parte de daños.

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu agente para instalarla |
| `skill/rompe-tu-interfaz/SKILL.md` | La skill: las 13 pruebas y cómo hacerlas |
| `skill/rompe-tu-interfaz/parte.html` | La página del parte de daños. Tu agente solo cambia el bloque `PARTE` |
| `ejemplo/` | Una pantalla frágil para probarla y su parte de daños, con capturas |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior) |

## Tu privacidad

Todo pasa en tu ordenador: la skill prueba tu prototipo en local, no envía formularios ni sube capturas. Nunca prueba
en producción ni con datos de usuarios reales, y no cambia tu código sin decírtelo.

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a Rompe tu interfaz» y te ayuda a preparar el
*pull request* paso a paso, sin enviar nada sin tu OK. Ideas: más pruebas (texto de derecha a izquierda, zoom al
200 %, modo oscuro), otros idiomas, un parte que compare dos versiones. Lo que se acepta, en
[`CONTRIBUTING.md`](CONTRIBUTING.md).

Licencia MIT.
