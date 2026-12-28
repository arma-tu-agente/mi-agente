# Sistema · cómo parte solo (A · Activa)

Manda en: las tareas programadas, el control de reglas y cómo se agrega una tarea nueva.

## Una tarea que se repite vive en 3 lugares
1. **`Calendario.md`** · qué se hace y cuándo, en una línea, con el id de la tarea y su guía.
2. **`Docs/sistema/tareas-programadas.json`** · la tarea programada: su horario (cron) y el texto con que parte.
3. **La carpeta del tema en `Docs/` o su skill** · el contenido: el mensaje, la guía o la receta.

Cada lugar apunta a los otros y **no copia el texto**. Si cambias el mensaje, cambias solo la guía.

## Agregar una tarea nueva
1. Escribe o elige su guía (un archivo de `Docs/` o un skill de `.claude/skills/`).
2. Agrega la entrada en `tareas-programadas.json` con un `id` corto en minúsculas y guiones.
3. Agrega la línea en `Calendario.md` con ese mismo id: «tarea `tu-id`».
4. Corre `node Docs/sistema/control-de-reglas.mjs`: revisa que estén los 3 lugares.
5. Prográmala donde corre tu agente (las tareas programadas de la app de Claude, o el programador de tu computador) con el `prompt` del JSON. **El JSON es el respaldo:** si se pierde la tarea programada, se rehace desde aquí.

Al crear, mover o borrar una tarea, actualiza los 3 lugares en el mismo turno.

## El cron en 10 segundos
`minuto hora día-del-mes mes día-de-la-semana`
- `30 8 * * *` · todos los días a las 08:30.
- `0 9-19/2 * * 1-6` · cada 2 horas de 09:00 a 19:00, de lunes a sábado.
- `0 17 * * 5` · los viernes a las 17:00.

## La oficina del equipo
Si tu empresa tiene una oficina compartida, tu agente se conecta con `Docs/sistema/oficina.mjs`. Los pasos están en [`oficina.md`](oficina.md).

## El control de reglas
`node Docs/sistema/control-de-reglas.mjs` revisa, sin instalar nada:
- que estén los archivos clave y no pasen de su largo;
- que no haya archivos sueltos en la entrada;
- que la tabla de `Agente.md` apunte a archivos que existen;
- que cada skill y cada agente figure en `Agente.md`;
- que cada tarea programada esté en `Calendario.md` y su guía exista;
- que no haya algo con forma de clave, correo o teléfono en la carpeta;
- cuántos huecos `{…}` quedan por llenar (esto avisa, no falla).

Sale con ✅ o con la lista de lo que falla. Si tu dueño cambia una regla de largo o de orden, cámbiala arriba del script, en `REGLAS`.
