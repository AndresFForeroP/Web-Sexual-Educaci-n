import rawContent from '../../contenido.md?raw'

const WORLD_NAMES = {
  1: 'Métodos anticonceptivos',
  2: 'Sexualidad masculina',
  3: 'Sexualidad femenina',
  4: 'El placer',
  5: 'Infecciones de transmisión sexual',
  6: 'Homosexualidad',
}

function parseWorldBody(id, body) {
  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  const subtitle = lines[0] || ''
  const intro = lines[1]?.startsWith('Explora') ? lines[1] : ''
  const restStart = intro ? 2 : 1

  const urlIndex = lines.findIndex((line, i) => i >= restStart && /^https?:\/\//i.test(line))
  const gameUrl = urlIndex !== -1 ? lines[urlIndex] : null
  const gameLines =
    urlIndex !== -1
      ? lines.slice(restStart, urlIndex)
      : lines.slice(restStart).filter((line) => /link|juega|juego|divi[eé]rtete/i.test(line))

  const afterGameStart = urlIndex !== -1 ? urlIndex + 1 : restStart + gameLines.length
  const infoLines = lines
    .slice(afterGameStart)
    .filter((line) => !/^(?:MAS\s+)?INFORMACION\s+AQUI$/i.test(line))

  const infoBlocks = infoLines.map((text) => ({
    type: text.startsWith('¿') || /^Sabias que/i.test(text) ? 'heading' : 'paragraph',
    text,
  }))

  const fullText = lines.join(' ')
  const hasVideoUrl = lines.some((line) => /^https?:\/\/.*(youtube|youtu\.be|vimeo|\.mp4)/i.test(line))
  const pendingMedia = []

  if (/\bvideo\b/i.test(fullText) && !hasVideoUrl) {
    pendingMedia.push('Video: Contenido pendiente')
  }
  if (/\bhistorietas?\b/i.test(fullText)) {
    pendingMedia.push('Historietas: Contenido pendiente')
  }

  return {
    id,
    name: WORLD_NAMES[id] || subtitle || `Mundo ${id}`,
    subtitle,
    intro,
    gameLines,
    gameUrl,
    infoBlocks,
    pendingMedia,
  }
}

function parseWorlds(raw) {
  const normalized = raw.replace(/\r\n/g, '\n')
  const matches = [...normalized.matchAll(/^MUNDO\s+(\d+)\s*$/gm)]

  return matches.map((match, index) => {
    const id = Number(match[1])
    const start = match.index + match[0].length
    const end = index + 1 < matches.length ? matches[index + 1].index : normalized.length
    return parseWorldBody(id, normalized.slice(start, end))
  })
}

export const worlds = parseWorlds(rawContent)

export function getWorldById(id) {
  return worlds.find((world) => world.id === Number(id)) || null
}
