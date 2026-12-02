import rawContent from '../../contenido.md?raw'

const WORLD_NAMES = {
  1: 'Métodos anticonceptivos',
  2: 'Sexualidad masculina',
  3: 'Sexualidad femenina',
  4: 'El placer',
  5: 'Infecciones de transmisión sexual',
  6: 'Homosexualidad',
}

export const PLANET_STYLES = {
  1: {
    color: 'var(--mundo-1)',
    glow: 'rgba(46, 196, 182, 0.45)',
    size: '96px',
    texture: 'bands',
    ring: true,
    delay: '0s',
  },
  2: {
    color: 'var(--mundo-2)',
    glow: 'rgba(76, 111, 255, 0.45)',
    size: '86px',
    texture: 'crater',
    moon: true,
    delay: '-1.2s',
  },
  3: {
    color: 'var(--mundo-3)',
    glow: 'rgba(224, 72, 155, 0.45)',
    size: '104px',
    texture: 'swirl',
    delay: '-2.4s',
  },
  4: {
    color: 'var(--mundo-4)',
    glow: 'rgba(255, 122, 89, 0.45)',
    size: '82px',
    texture: 'spots',
    delay: '-0.8s',
  },
  5: {
    color: 'var(--mundo-5)',
    glow: 'rgba(245, 197, 66, 0.45)',
    size: '98px',
    texture: 'waves',
    delay: '-3.1s',
  },
  6: {
    color: 'var(--mundo-6)',
    glow: 'rgba(226, 240, 203, 0.45)',
    size: '94px',
    texture: 'rainbow',
    delay: '-1.8s',
  },
}

const mediaImages = import.meta.glob('../../media/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const mediaVideos = import.meta.glob('../../media/**/*.mp4', {
  eager: true,
  import: 'default',
})

const mediaMarkdown = import.meta.glob('../../media/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function getMediaEntries(globObj, folderName) {
  const prefix = `/media/${folderName}/`
  return Object.entries(globObj)
    .filter(([path]) => path.includes(prefix))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, value]) => value)
}

function extractDriveId(text) {
  const match = text.match(/https?:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/i)
  return match ? match[1] : null
}

function extractYoutubeIds(text) {
  const regex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/gi
  const ids = []
  for (const match of text.matchAll(regex)) {
    if (!ids.includes(match[1])) {
      ids.push(match[1])
    }
  }
  return ids
}

function parseIntroSection(raw) {
  const normalized = raw.replace(/\r\n/g, '\n')
  const firstWorldIndex = normalized.search(/^MUNDO\s+1\s*$/m)
  const beforeWorlds = (firstWorldIndex !== -1 ? normalized.slice(0, firstWorldIndex) : '').trim()

  const localVideos = getMediaEntries(mediaVideos, 'paginaPrincipal')
  const images = getMediaEntries(mediaImages, 'paginaPrincipal').map((src, index, list) => ({
    src,
    alt: list.length > 1 ? `Bienvenida (${index + 1} de ${list.length})` : 'Bienvenida',
  }))

  if (!beforeWorlds) {
    return { title: '', text: '', videoId: null, localVideos, images }
  }

  const lines = beforeWorlds
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !/^INTRODUCCI[ÓO]N$/i.test(line))

  const videoId = extractDriveId(beforeWorlds)
  const textLines = lines.filter((line) => !/drive\.google\.com/i.test(line))

  return {
    title: textLines[0] || '',
    text: textLines.slice(1).join(' '),
    videoId,
    localVideos,
    images,
  }
}

function parseWorldBody(id, body) {
  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

  const subtitle = lines[0] || ''
  const intro = lines[1]?.startsWith('Explora') ? lines[1] : ''
  const restStart = intro ? 2 : 1

  const urlIndex = lines.findIndex(
    (line, i) => i >= restStart && /^https?:\/\//i.test(line) && !/youtu\.?be/i.test(line)
  )
  const gameUrl = urlIndex !== -1 ? lines[urlIndex] : null
  const gameLines =
    urlIndex !== -1
      ? lines.slice(restStart, urlIndex)
      : lines.slice(restStart).filter((line) => /link|juega|juego|divi[eé]rtete/i.test(line))

  const afterGameStart = urlIndex !== -1 ? urlIndex + 1 : restStart + gameLines.length
  const infoLines = lines
    .slice(afterGameStart)
    .filter((line) => !/^(?:MAS\s+)?INFORMACION\s+AQUI$/i.test(line) && !/youtu\.?be/i.test(line))

  const infoBlocks = infoLines.map((text) => {
    if (text.startsWith('- ')) {
      return { type: 'list-item', text: text.slice(2) }
    }
    return {
      type: text.startsWith('¿') || /^Sabias que/i.test(text) ? 'heading' : 'paragraph',
      text,
    }
  })

  const folder = `mundo${id}`
  const name = WORLD_NAMES[id] || subtitle || `Mundo ${id}`
  const imageAlt = subtitle || name
  const allImages = getMediaEntries(mediaImages, folder).map((src, index, list) => ({
    src,
    alt: list.length > 1 ? `${imageAlt} (${index + 1} de ${list.length})` : imageAlt,
  }))
  const images = id === 3 ? allImages.slice(0, 1) : allImages
  const comics = id === 3 ? allImages.slice(1) : []

  const localVideos = getMediaEntries(mediaVideos, folder)
  const mdTexts = getMediaEntries(mediaMarkdown, folder).join('\n')
  const youtubeIds = extractYoutubeIds(`${body}\n${mdTexts}`)

  return {
    id,
    name,
    subtitle,
    intro,
    gameLines,
    gameUrl,
    youtubeIds,
    localVideos,
    images,
    comics,
    infoBlocks,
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

export const introContent = parseIntroSection(rawContent)
export const worlds = parseWorlds(rawContent)

export function getWorldById(id) {
  return worlds.find((world) => world.id === Number(id)) || null
}
