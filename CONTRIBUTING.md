# Proponer una mejora

Rompe tu interfaz es de código abierto y se puede mejorar con un *pull request*. Si no lo has hecho nunca, pega en tu
asistente «Quiero proponer una mejora a Rompe tu interfaz»: `AGENTS.md` le dice cómo prepararlo contigo, paso a paso,
sin enviar nada sin tu OK.

## Qué se acepta

- **Arreglos:** algo que no funciona o que sale mal (una prueba que la skill hace mal, un parte que no se ve bien).
  Cuenta cómo pasó.
- **Pruebas nuevas** que encuentren fallos reales y se puedan hacer en local: texto de derecha a izquierda, zoom,
  modo oscuro.
- **Textos más claros** en `AGENTS.md`, la skill o el README, y casos que las instrucciones no prevén.

## Qué no

- Cambios que hagan que la skill pruebe en producción, envíe datos o cambie el código de nadie sin avisar.
- Cambios que rompan el contrato del parte (el bloque `PARTE`, los 16 KB, el pie) o que hagan que cargue algo de
  internet.
- Dependencias: ni en la página ni en los tests.
- Datos de nadie en el ejemplo: el equipo, inventado.

## Cómo

1. Una copia del repo en tu cuenta (*fork*) y una rama con un nombre que diga el cambio.
2. El cambio y, antes de enviarlo, `npm test` (sin dependencias, Node 18 o superior).
3. El *pull request*, con qué cambia y por qué.

Los revisa Cardan School. Un fallo de seguridad no va en un *pull request* ni en un issue: mira `SECURITY.md`.
