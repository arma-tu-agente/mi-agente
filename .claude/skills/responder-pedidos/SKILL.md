---
name: responder-pedidos
description: Ejemplo de skill (la receta de una tarea). Deja lista, en borrador, la respuesta a una consulta de pedido, con el precio y el plazo de la lista de servicios, para que el dueño la revise. Usar cuando llega una consulta por un pedido, o con la tarea programada revisar-consultas. No envía nada.
---

> **Lee primero** `Agente.md`. Manda sobre este archivo. Reemplaza este ejemplo por el relato de **tu** primera tarea (R · Relata).

# Responder pedidos

**Mi tarea en una línea:** Cuando {qué la hace partir}, deja listo {qué} para que {mi dueño} lo revise.
> Ejemplo: Cuando llega una consulta por un pedido de torta, deja lista la respuesta en borrador para que la dueña la revise.

## Qué la hace partir
{dónde llega y cómo se reconoce}
> Ejemplo: un mensaje nuevo que pregunta por una torta, un precio o una fecha.

## Dónde está la información
- Precios, plazos y horarios: `Docs/servicios/SERVICIOS.md`.
- Cómo responder: `Docs/ventas/guion-de-mensajes.md`.
- Cómo habla: `Docs/marca/voz.md`.
- {otra fuente: una planilla, un calendario, una carpeta}

## Pasos
1. Lee la consulta completa. Anota qué pide, para qué día y para cuántas personas.
2. Busca en `SERVICIOS.md` el servicio que corresponde. Si no está, para y pregunta.
3. Revisa los límites de `Agente.md` (¿es para menos de 48 horas? ¿pide un descuento?). Si choca, para y pregunta.
4. Escribe la respuesta con `guion-de-mensajes.md` y `voz.md`.
5. Pásala por el agente `revisor`. Si NO PASA, corrígela y vuelve a pasarla.
6. Déjala en borrador y agrégala a «Espera el sí de mi dueño» en `Calendario.md`.
7. Anota en `Historia/bitacora.md`.
{cambia estos pasos por los de tu tarea: cuéntale a tu agente la última vez que la hiciste}

## Qué nunca
- Enviar la respuesta. Solo borrador.
- Inventar un precio, un sabor o una fecha que no esté en `SERVICIOS.md`.
- {otro límite}

## Cómo sé que quedó bien
- {tu criterio}
> Ejemplo: tiene el precio correcto, responde la pregunta y pide el dato que falta, en 3 frases.

## Pruebas
Antes de que parta sola, pásale los 3 casos de `casos-de-prueba.md` (M · Monta). Cada error se vuelve una regla aquí o en `Agente.md`.
