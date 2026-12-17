<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PlanetNode from './PlanetNode.vue'
import { isWorldUnlocked } from '../data/progress'
import { PLANET_STYLES, worlds } from '../data/worlds'

const route = useRoute()
const isOpen = ref(false)

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  }
)
</script>

<template>
  <div class="sidebar-wrapper">
    <button
      type="button"
      class="menu-toggle"
      :aria-expanded="isOpen"
      aria-controls="sidebar-nav"
      aria-label="Abrir menú de navegación de mundos"
      @click="isOpen = !isOpen"
    >
      {{ isOpen ? 'Cerrar' : 'Mundos' }}
    </button>

    <div v-if="isOpen" class="backdrop" @click="isOpen = false"></div>

    <nav
      id="sidebar-nav"
      :class="['sidebar', { abierta: isOpen }]"
      aria-label="Navegación entre mundos"
    >
      <router-link to="/" class="nav-item nav-inicio" aria-label="Ir al mapa galáctico">
        <span class="inicio-icono" aria-hidden="true">✦</span>
        <span>Inicio</span>
      </router-link>

      <ul class="nav-lista">
        <li v-for="world in worlds" :key="world.id">
          <router-link
            v-if="isWorldUnlocked(world.id)"
            :to="`/mundo/${world.id}`"
            class="nav-item"
            :aria-label="`Ir a Mundo ${world.id}: ${world.name}`"
          >
            <PlanetNode
              :id="world.id"
              :name="world.name"
              v-bind="PLANET_STYLES[world.id]"
              size="26px"
              :clickable="false"
              :show-label="false"
              delay="0s"
            />
            <span class="nav-nombre">{{ world.name }}</span>
          </router-link>

          <div
            v-else
            class="nav-item nav-bloqueado"
            aria-disabled="true"
            :aria-label="`Mundo ${world.id}: ${world.name} (bloqueado)`"
          >
            <PlanetNode
              :id="world.id"
              :name="world.name"
              v-bind="PLANET_STYLES[world.id]"
              size="26px"
              :clickable="false"
              :show-label="false"
              :locked="true"
              delay="0s"
            />
            <span class="nav-nombre">{{ world.name }}</span>
          </div>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.menu-toggle {
  position: fixed;
  top: 0.85rem;
  right: 0.85rem;
  z-index: 40;
  font-family: var(--font-title);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  background: rgba(26, 18, 64, 0.9);
  border: 1px solid var(--glass-border);
  border-radius: 999px;
  padding: 0.45rem 1rem;
  backdrop-filter: blur(10px);
  cursor: pointer;
}

.menu-toggle:focus-visible {
  outline: 3px solid var(--text-primary);
  outline-offset: 2px;
}

.backdrop {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: rgba(11, 11, 30, 0.65);
}

.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 250px;
  z-index: 35;
  padding: 1.25rem 0.85rem;
  background: rgba(11, 11, 30, 0.92);
  border-right: 1px solid var(--glass-border);
  backdrop-filter: blur(14px);
  overflow-y: auto;
  transform: translateX(-100%);
  transition: transform 0.25s ease;
}

.sidebar.abierta {
  transform: translateX(0);
}

.nav-lista {
  list-style: none;
  padding: 0;
  margin: 0.75rem 0 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 0.65rem;
  border-radius: 0.75rem;
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 0.92rem;
  font-weight: 600;
  border: 1px solid transparent;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.nav-inicio {
  font-family: var(--font-title);
  font-size: 1rem;
  color: var(--text-primary);
  background: rgba(244, 241, 255, 0.06);
}

.inicio-icono {
  width: 26px;
  text-align: center;
  flex-shrink: 0;
}

.nav-item:hover {
  color: var(--text-primary);
  background: rgba(244, 241, 255, 0.08);
}

.nav-item:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}

.nav-item.router-link-active {
  color: var(--text-primary);
  background: rgba(244, 241, 255, 0.14);
  border-color: var(--glass-border);
}

.nav-nombre {
  line-height: 1.25;
}

.nav-bloqueado {
  opacity: 0.48;
  cursor: not-allowed;
}

.nav-bloqueado:hover {
  color: var(--text-secondary);
  background: transparent;
}

@media (min-width: 1120px) {
  .menu-toggle,
  .backdrop {
    display: none;
  }

  .sidebar {
    transform: translateX(0);
    background: var(--glass-bg);
    width: 230px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sidebar,
  .nav-item {
    transition: none;
  }
}
</style>
