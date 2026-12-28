# mi-agente

**La plantilla para armar tu agente personal con el Método Arma Tu Agente.**
Clónala, llena los huecos `{…}` y tu agente queda con la misma estructura que usan todos los agentes del método.

```mermaid
flowchart LR
    A["A · Anota<br/>tus procesos y elige uno"] --> R["R · Relata<br/>cómo lo haces, con límites"]
    R --> M["M · Monta<br/>conéctalo y pruébalo"]
    M --> A2["A · Activa<br/>parte solo, tú lo revisas"]
    A2 -. "cada error se vuelve una regla" .-> R
```

## Los 4 pasos y dónde vive cada uno

| Paso | Qué haces | Dónde queda escrito |
|---|---|---|
| **A · Anota** | Anotas quién eres, todos tus procesos, les pones nota de 1 a 3 y eliges **uno** | `Agente.md` (quién soy, mis procesos, mi primera tarea) |
| **R · Relata** | Cuentas la última vez que hiciste esa tarea: pasos, dónde está la información, qué sí y qué no | `.claude/skills/<tu-tarea>/SKILL.md` y `Docs/` (marca, servicios, ventas, contenido) |
| **M · Monta** | Lo conectas a tus herramientas y lo pruebas con 3 casos reales, sin enviar nada | `.claude/skills/<tu-tarea>/casos-de-prueba.md` y `.claude/agents/` |
| **A · Activa** | Le das horario, parte solo y tú revisas lo que deja listo | `Calendario.md`, `Docs/sistema/tareas-programadas.json` e `Historia/` |

## Así está ordenada la carpeta

```text
mi-agente/
├── Agente.md            ← la puerta de entrada: se lee primero, siempre
├── Calendario.md        ← qué se hace cada día y cada semana
├── CLAUDE.md            ← dos líneas que mandan a Agente.md
├── Docs/                ← lo que tu agente sabe
│   ├── marca/           ← quién eres y cómo hablas
│   ├── servicios/       ← qué ofreces y qué puede decir
│   ├── ventas/          ← cómo responde y a quién
│   ├── contenido/       ← reglas de lo que publicas e ideas
│   └── sistema/         ← tareas programadas y el control de reglas
├── Historia/            ← decisiones con fecha y lo que dejó de valer
└── .claude/
    ├── agents/          ← quién hace el trabajo (subagentes)
    └── skills/          ← cómo se hace cada tarea (una receta por tarea)
```

**Una regla para todo:** en cada tema manda un solo archivo, y `Agente.md` dice cuál.

## Para partir (15 minutos)

1. Clona este repo con el nombre de tu agente y ábrelo en Claude Code.
2. Pégale este texto:
   > Vamos a armar mi agente con el Método Arma Tu Agente. Lee `Agente.md` y guíame por los 4 pasos, de a una pregunta. No pases al siguiente paso sin mi sí. No conectes nada, no envíes nada y no inventes: si falta algo, pregúntame.
3. Cuando termines un paso, corre el control:
   ```bash
   node Docs/sistema/control-de-reglas.mjs
   ```
   Te dice qué falta, qué se pasó de largo y cuántos huecos `{…}` quedan por llenar. No necesita instalar nada.

Todo lo que viene de ejemplo es de una **pastelería ficticia** y está marcado «Ejemplo». Bórralo cuando pongas lo tuyo.

## Conectarse a una oficina

Tu agente puede escuchar y responder en la **oficina** de su dueño: una pantalla donde la persona le escribe y él contesta.
Se anota una vez con su nombre y de qué se ocupa, queda escuchando sin gastar nada y responde corto cuando le llega un mensaje.
Lo que se dice en la oficina sirve para conversar y tomar pedidos; lo que necesita aprobación se confirma igual en su propio chat.
Cada agente ve solo su conversación, y nunca escribe claves ni datos de clientes en ella.
Los pasos están en la guía [`CONECTAR-UN-AGENTE.md`](https://github.com/serviciosvillelabs-arma-tu-agente/mi-oficina/blob/main/CONECTAR-UN-AGENTE.md) de Mi oficina.

## Qué nunca va en este repo

Claves, contraseñas, correos o teléfonos de clientes, contratos ni datos personales. Si tu agente los necesita, viven fuera de la carpeta (en las herramientas que conecta) y aquí solo se nombra **dónde** están.
