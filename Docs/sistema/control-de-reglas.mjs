#!/usr/bin/env node
// Control de reglas de mi-agente. Revisa que la carpeta siga ordenada, sin instalar nada.
// Uso: node Docs/sistema/control-de-reglas.mjs   (sale con 1 si algo falla)
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// ── Lo que puedes ajustar ────────────────────────────────────────────────
const REGLAS = {
  // archivo: máximo de líneas (null = solo tiene que existir)
  archivos: {
    'Agente.md': 200,
    'Calendario.md': 150,
    'CLAUDE.md': 20,
    'README.md': 120,
    'Docs/sistema/LEEME.md': 80,
    'Docs/sistema/tareas-programadas.json': null,
    'Docs/contenido/reglas-de-contenido.md': 60,
    'Historia/decisiones.md': null,
    'Historia/bitacora.md': null,
  },
  largoSkill: 150,   // líneas de cada .claude/skills/*/SKILL.md
  largoAgente: 100,  // líneas de cada .claude/agents/*.md
  largoDoc: 150,     // líneas de cualquier otro .md de Docs/
  // lo único que puede estar en la entrada de la carpeta
  entrada: ['Agente.md', 'Calendario.md', 'CLAUDE.md', 'README.md', 'Docs', 'Historia', '.claude', '.git', '.gitignore', '.oficina', '.DS_Store', 'LICENSE', 'LICENSE.md'],
  // palabras que tu dueño no quiere ver escritas (en minúsculas)
  palabrasProhibidas: [],
}
// ─────────────────────────────────────────────────────────────────────────

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const malo = [], aviso = []
const ruta = (r) => path.join(RAIZ, r)
const existe = (r) => fs.existsSync(ruta(r))
const lee = (r) => (existe(r) ? fs.readFileSync(ruta(r), 'utf8') : '')
const lineas = (t) => t.trimEnd().split('\n').length

// 1. Archivos clave y su largo
for (const [f, max] of Object.entries(REGLAS.archivos)) {
  if (!existe(f)) { malo.push(`falta ${f}`); continue }
  if (max && lineas(lee(f)) > max) malo.push(`${f} tiene ${lineas(lee(f))} líneas (máximo ${max}): fusiona o mueve lo viejo a Historia/archivo/`)
}

// 2. Nada suelto en la entrada
for (const f of fs.readdirSync(RAIZ)) if (!REGLAS.entrada.includes(f)) malo.push(`suelto en la entrada: ${f} (muévelo a su carpeta)`)

// 3. La tabla «Qué leer según la tarea» apunta a archivos que existen
const agente = lee('Agente.md')
for (const l of agente.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Si vas') && !l.startsWith('|--'))) {
  for (const m of l.matchAll(/`([^`{}]+\.(md|json|mjs))`/g)) if (!existe(m[1])) malo.push(`Agente.md apunta a algo que no existe: ${m[1]}`)
}

// 4. Skills y agentes: cada uno con su ficha y nombrado en Agente.md
const ficha = (t) => {
  const m = t.match(/^---\n([\s\S]*?)\n---/)
  if (!m) return {}
  return Object.fromEntries(m[1].split('\n').map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map((x) => [x[1], x[2]]))
}
const SK = '.claude/skills', AG = '.claude/agents'
for (const s of existe(SK) ? fs.readdirSync(ruta(SK)).filter((x) => !x.startsWith('.')) : []) {
  const f = `${SK}/${s}/SKILL.md`, t = lee(f), fm = ficha(t)
  // una carpeta vacía (quedó al mover o borrar un skill) no rompe nada: se avisa. Si tiene archivos y le falta SKILL.md, sí es un error
  if (fs.statSync(ruta(`${SK}/${s}`)).isDirectory() && !fs.readdirSync(ruta(`${SK}/${s}`)).some((x) => x !== '.DS_Store')) { aviso.push(`la carpeta del skill ${s} está vacía: bórrala o escribe su SKILL.md`); continue }
  if (!t) { malo.push(`el skill ${s} no tiene SKILL.md`); continue }
  if (fm.name !== s) malo.push(`${f}: el name de la ficha tiene que ser «${s}»`)
  if (!fm.description) malo.push(`${f}: falta la description (Claude la usa para saber cuándo cargarlo)`)
  if (lineas(t) > REGLAS.largoSkill) malo.push(`${f} pasó de ${REGLAS.largoSkill} líneas`)
  if (!agente.includes('`' + s + '`')) malo.push(`el skill ${s} no figura en Agente.md`)
}
for (const a of existe(AG) ? fs.readdirSync(ruta(AG)).filter((x) => x.endsWith('.md')) : []) {
  const f = `${AG}/${a}`, t = lee(f), fm = ficha(t), n = a.replace(/\.md$/, '')
  if (fm.name !== n) malo.push(`${f}: el name de la ficha tiene que ser «${n}»`)
  if (!fm.description) malo.push(`${f}: falta la description`)
  if (lineas(t) > REGLAS.largoAgente) malo.push(`${f} pasó de ${REGLAS.largoAgente} líneas`)
  if (!agente.includes('`' + n + '`')) malo.push(`el agente ${n} no figura en Agente.md`)
}

// 5. Tareas programadas: 3 lugares (calendario, tarea y guía)
const calendario = lee('Calendario.md')
let tareas = {}
try { tareas = JSON.parse(lee('Docs/sistema/tareas-programadas.json') || '{}').tareas || {} }
catch (e) { malo.push(`tareas-programadas.json no se puede leer: ${e.message}`) }
for (const [id, t] of Object.entries(tareas)) {
  for (const c of ['nombre', 'cron', 'guia', 'prompt']) if (!t[c]) malo.push(`la tarea ${id} no tiene «${c}»`)
  if (t.cron && t.cron.trim().split(/\s+/).length !== 5) malo.push(`la tarea ${id} tiene un cron raro: «${t.cron}» (son 5 campos)`)
  if (t.guia && !existe(t.guia)) malo.push(`la tarea ${id} apunta a una guía que no existe: ${t.guia}`)
  if (!calendario.includes('`' + id + '`')) malo.push(`la tarea ${id} no está en Calendario.md (anótala con «tarea \`${id}\`»)`)
}
for (const m of calendario.matchAll(/tarea `([^`{}]+)`/g)) if (!tareas[m[1]]) malo.push(`Calendario.md nombra la tarea ${m[1]} y no está en tareas-programadas.json`)

// 6. Privacidad y palabras prohibidas, en todos los archivos de texto
const TEXTO = /\.(md|json|mjs|js|txt|ya?ml|csv|html)$/i
const archivos = []
const recorre = (d) => {
  for (const e of fs.readdirSync(ruta(d), { withFileTypes: true })) {
    if (['.git', 'node_modules'].includes(e.name)) continue
    const r = d ? `${d}/${e.name}` : e.name
    if (e.isDirectory()) recorre(r)
    else if (TEXTO.test(e.name)) archivos.push(r)
  }
}
recorre('')
const SENSIBLE = [
  [/\b(s[k]|gh[pousr]|xox[abprs])[-_][A-Za-z0-9_-]{16,}/, 'algo con forma de clave'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'una llave privada'],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z]{2,}/, 'un correo'],
  [/\+\d{1,3}[\s-]?\d[\d\s-]{6,}\d/, 'un teléfono'],
]
const ESTE = 'Docs/sistema/control-de-reglas.mjs'
for (const f of archivos) {
  if (f === ESTE) continue
  const t = lee(f)
  t.split('\n').forEach((l, i) => {
    for (const [re, q] of SENSIBLE) if (re.test(l)) malo.push(`${f}:${i + 1} parece tener ${q}: sácalo de la carpeta`)
    for (const p of REGLAS.palabrasProhibidas) if (l.toLowerCase().includes(p)) malo.push(`${f}:${i + 1} usa «${p}»`)
  })
  if (f.startsWith('Docs/') && f.endsWith('.md') && !(f in REGLAS.archivos) && lineas(t) > REGLAS.largoDoc) malo.push(`${f} pasó de ${REGLAS.largoDoc} líneas`)
}

// 7. Huecos por llenar (avisa, no falla)
for (const f of archivos.filter((f) => /\.(md|json)$/.test(f) && f !== 'README.md' && !f.startsWith('Historia/archivo/'))) {
  const n = (lee(f).match(/\{[^{}\n"]{1,80}\}/g) || []).filter((x) => x !== '{…}').length
  if (n) aviso.push(`${f}: ${n} hueco${n > 1 ? 's' : ''} {…} por llenar`)
}
const ejemplos = archivos.filter((f) => /Ejemplo/.test(lee(f)) && f !== 'README.md' && f !== ESTE).length
if (ejemplos) aviso.push(`${ejemplos} archivos todavía traen líneas «Ejemplo»: bórralas cuando pongas lo tuyo`)

// Resultado
if (aviso.length) console.log('ℹ️  Por llenar o revisar\n- ' + aviso.join('\n- '))
console.log(malo.length ? '❌ Hay que arreglar\n- ' + malo.join('\n- ') : '✅ La carpeta está en orden')
process.exit(malo.length ? 1 : 0)
