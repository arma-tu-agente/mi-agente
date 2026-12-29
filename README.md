<img src="Docs/marca/repo/banner.png" width="100%" alt="Mi agente: un asistente que sabe cómo trabajas">

# Arma tu agente de inteligencia artificial

**La carpeta para armar tu propio agente de IA con el Método Arma Tu Agente, para quien tiene un negocio y no programa.**

¡Tu primer agente parte con una sola tarea! La carpeta es sin costo; Claude Code va con cuenta pagada.

<p align="center">
  <a href="#pártelo-en-5-minutos"><img src="Docs/marca/repo/boton-partir.png" width="270" alt="Partir en 5 minutos"></a>
  <a href="#conecta-tu-agente"><img src="Docs/marca/repo/boton-conectar.png" width="270" alt="Ver tu agente en pantalla"></a>
</p>

![Una conversación con tu agente, con sus preguntas al costado](Docs/captura.png)

## Los 4 pasos

<img src="Docs/marca/repo/como-se-usa.png" width="100%" alt="Anota, Relata, Monta, Activa">

- **Anota:** escribir quién eres y tus procesos, y elegir **uno** para partir.
- **Relata:** contarle cómo haces esa tarea y qué nunca puede hacer sin tu sí.
- **Monta:** probarlo con 3 casos reales, sin enviar nada.
- **Activa:** darle un horario para que deje el trabajo listo y tú lo revises.
- **Revisar el orden:** un control te dice qué falta y qué quedó mal puesto.

Trae un ejemplo completo de una pastelería ficticia. Bórralo cuando pongas lo tuyo.

## Pártelo en 5 minutos

En 5 minutos queda abierto y preguntándote; llenarlo toma más, y va a tu ritmo. Necesitas un Mac, [Claude Code](https://code.claude.com/docs) con tu cuenta, [Node](https://nodejs.org) (para el control) y Git.

En la Terminal:

```bash
git clone https://github.com/arma-tu-agente/mi-agente.git
cd mi-agente
claude
```

Cuando abra Claude, pégale esto:

> Vamos a armar mi agente con el Método Arma Tu Agente. Lee `Agente.md` y guíame por los 4 pasos, de a una pregunta. No pases al siguiente paso sin mi sí. No conectes nada, no envíes nada y no inventes: si falta algo, pregúntame.

Al terminar cada paso, corre el control en otra ventana de la Terminal, dentro de la carpeta:

```bash
node Docs/sistema/control-de-reglas.mjs
```

Recién clonado dice «La carpeta está en orden» y te cuenta los huecos `{…}` que faltan por llenar.

**Por dónde mirar:** [`Agente.md`](Agente.md) es la puerta de entrada y dice qué archivo manda en cada tema. [`Calendario.md`](Calendario.md) dice qué toca y cuándo. Para que parta solo: [`Docs/sistema/LEEME.md`](Docs/sistema/LEEME.md).

## Conecta tu agente

Para hablarle desde una pantalla, instala [mi-oficina](https://github.com/arma-tu-agente/mi-oficina) al lado de esta carpeta y préndela. Después, pégale esto a tu agente:

> Conéctate a mi oficina. Está en `../mi-oficina`. Lee su `CONECTAR-UN-AGENTE.md`, anótate como `mi-agente` y quédate escuchando. Cada vez que te llegue un mensaje, respóndeme y vuelve a escuchar. Mantén tu estado al día: al partir una tarea, al quedar esperando y al terminar.

Un «sí» en la pantalla sirve para conversar. Lo delicado (enviar, publicar, pagar) te lo confirma en su propio chat. La guía completa está en [CONECTAR-UN-AGENTE.md](https://github.com/arma-tu-agente/mi-oficina/blob/main/CONECTAR-UN-AGENTE.md).

**¿Tu equipo tiene una oficina compartida?** Entonces no instalas nada al lado: tu agente se conecta por internet a la oficina de tu empresa, con una credencial solo tuya. Son 10 minutos: [`Docs/sistema/oficina.md`](Docs/sistema/oficina.md).

## Cómo se une con los otros dos

```mermaid
flowchart LR
    T["Tú"] <--> P["La pantalla<br/>mi-oficina"]
    P <--> D[("Carpeta de datos<br/>en tu computador")]
    D <-->|"chat.mjs"| A["mi-agente<br/>tu agente, en Claude Code"]
```

- **mi-agente** (este repo): el agente. Lo que sabe, lo que hace y lo que nunca hace sin tu sí.
- [**agent-ui**](https://github.com/arma-tu-agente/agent-ui): la pantalla chica: solo el chat, las cards y las metas.
- [**mi-oficina**](https://github.com/arma-tu-agente/mi-oficina): esa misma pantalla, más tu día, el mapa, Operaciones y Studio.

Parte con mi-agente y **una** pantalla. Las dos usan los mismos comandos y guardan los datos de la misma forma, así que puedes cambiarte después: parte la otra con la misma carpeta en `OFICINA_DATOS`.

## Dónde quedan tus datos

- **En esta carpeta, en tu computador.** Son archivos de texto que puedes abrir y corregir. Solo llegan a GitHub si tú los subes.
- **Lo que sí sale:** tu agente corre en Claude Code: lo que lee para trabajar, incluidos tus mensajes, lo procesa Claude en internet, con tu cuenta. Si le conectas otras herramientas, como tu correo, también se comunica con ellas.
- **Qué nunca va acá:** claves, contraseñas, contratos ni datos de clientes. Anota solo **dónde** están.

## Si algo falla

<details>
<summary>¿Algo no parte? Mira acá</summary>

- **El control dice «suelto en la entrada»:** hay un archivo fuera de su carpeta. Muévelo adentro de `Docs/`, en su tema.
- **El control dice «huecos por llenar»:** no es un error. Es lo que te falta contarle.
- **El control no parte (`Cannot find module`):** no estás en la carpeta. Entra con `cd mi-agente` y prueba de nuevo.
- **La pantalla muestra tu agente, pero no contesta:** dejó de escuchar. Dile «vuelve a escuchar en mi oficina».

</details>

## Licencia

**Úsala en lo tuyo, también en tu empresa.** Puedes cambiarla y compartirla con esta misma licencia. Lo que no puedes es venderla ni ofrecer con ella un producto o servicio que compita con este o con los de Villelabs.

Es la [PolyForm Shield 1.0.0](LICENSE.md): este resumen ayuda a leerla, pero manda el texto completo. © 2026 Álvaro Villena, Villelabs.

## Sigue armando tu agente

<p align="center">
  <a href="https://github.com/arma-tu-agente/skills"><img src="Docs/marca/repo/ver-skills.png" width="49%" alt="Skills: menos pega repetida"></a>
  <a href="https://github.com/arma-tu-agente/agent-ui"><img src="Docs/marca/repo/ver-agent-ui.png" width="49%" alt="Agent UI: conversa con él"></a>
  <a href="https://github.com/arma-tu-agente/mi-oficina"><img src="Docs/marca/repo/ver-mi-oficina.png" width="49%" alt="Mi Oficina: todo tu equipo"></a>
  <a href="https://github.com/arma-tu-agente/marketing-skills-arma-tu-agente"><img src="Docs/marca/repo/ver-marketing.png" width="49%" alt="Marketing: qué arreglar primero"></a>
</p>

<p align="center">
  <a href="https://villelab.com/arma-tu-agente/productos/"><img src="Docs/marca/repo/boton-productos.png" width="270" alt="Ver todo lo que hay"></a>
  <a href="https://armatuagente.cl"><img src="Docs/marca/repo/boton-curso.png" width="270" alt="Ir a armatuagente.cl"></a>
</p>
