import { ref } from 'vue'

const STORAGE_KEY = 'web_sexual_completed_worlds'

function loadCompleted() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const completedWorlds = ref(loadCompleted())

export function isWorldCompleted(id) {
  return completedWorlds.value.includes(Number(id))
}

export function areAllWorldsCompleted() {
  return [1, 2, 3, 4, 5, 6].every((id) => isWorldCompleted(id))
}

export function isWorldUnlocked(id) {
  const numId = Number(id)
  return numId === 1 || isWorldCompleted(numId - 1)
}

export function markWorldCompleted(id) {
  const numId = Number(id)
  if (!completedWorlds.value.includes(numId)) {
    completedWorlds.value = [...completedWorlds.value, numId]
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedWorlds.value))
    } catch {
      // Ignorar errores de almacenamiento
    }
  }
}
