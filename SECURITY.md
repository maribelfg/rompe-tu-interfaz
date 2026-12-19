# Seguridad

Si encuentras un fallo de seguridad, **no abras un issue público**. Usa «Report a vulnerability» en la pestaña
Security de este repositorio: el informe nos llega solo a nosotros.

Esta herramienta son instrucciones (`AGENTS.md` y la skill) que sigue el agente de cada persona y una página para el
parte de daños (`parte.html`). Lo que prometen, y que está escrito como tests:

- La skill prueba solo en local o en un entorno de pruebas, nunca en producción ni con datos de usuarios reales.
- No envía formularios ni cambia el código de la persona sin decírselo, y deshace lo que cambie para probar.
- La página del parte es un solo archivo que no carga nada de internet ni envía nada; las capturas son archivos
  locales.
- Lo que escribe el agente en el parte se pone como texto, nunca como HTML.

La pantalla de `ejemplo/equipo.html` es frágil a propósito (pinta los nombres como HTML, entre otras cosas) para que la
skill tenga algo que romper. No la copies en un producto.

Respondemos en cuanto podamos y te contamos qué vamos a hacer.
