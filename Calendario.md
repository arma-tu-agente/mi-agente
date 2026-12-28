# Calendario · qué toca

Archivo vivo. Aquí está **qué** se hace y **cuándo**. El **cómo** está en la guía que nombra cada línea, y la tarea programada en `Docs/sistema/tareas-programadas.json`. Cada lugar apunta a los otros y no copia el texto (ver `Docs/sistema/LEEME.md`).

Formato de una línea: `HH:MM · qué se hace · Guía: archivo · tarea id-de-la-tarea · lo hace quién`

Zona horaria: {tu zona horaria, por ejemplo America/Santiago}.

## Todos los días
- 08:30 · Ejemplo: resumen de la mañana para la dueña: consultas nuevas y lo que espera su sí · Guía: `Docs/ventas/guion-de-mensajes.md` · tarea `resumen-de-la-manana`.
- 09:00 a 19:00, cada 2 horas · Ejemplo: revisar consultas de pedidos y dejar las respuestas en borrador · Guía: `.claude/skills/responder-pedidos/SKILL.md` · tarea `revisar-consultas` · lo revisa `revisor`.
- {HH:MM} · {qué se hace} · Guía: `{archivo}` · tarea `{id}`.

## Todas las semanas
- **Viernes, 17:00** · Ejemplo: cierre de la semana: cuántas consultas llegaron, cuántas se respondieron a tiempo y una mejora · Guía: `Docs/sistema/LEEME.md` · tarea `cierre-de-semana`.
- **{día}, {HH:MM}** · {qué se hace}.

## Espera el sí de mi dueño
Lo que está listo y no sale sin su aprobación. Cada punto se entiende solo: qué es, de dónde salió y para qué día.
- [ ] Ejemplo: respuesta a la consulta de una torta de cumpleaños para el sábado (borrador listo; falta confirmar si hay horno ese día).
- [ ] {qué es} · {de dónde salió} · {para qué día}.

## Acciones de estos días
Lo puntual, con fecha. Cuando se cierra, se marca `[x]`; a la semana se mueve a `Historia/bitacora.md`.
- [ ] {fecha} · {acción} · {quién}.
