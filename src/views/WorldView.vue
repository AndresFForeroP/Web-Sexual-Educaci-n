<script setup>
import { computed } from 'vue'
import { getWorldById } from '../data/worlds'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const world = computed(() => getWorldById(props.id))
</script>

<template>
  <article v-if="world" :class="['mundo-vista', `mundo-${world.id}`]">
    <nav class="navegacion">
      <router-link to="/" class="volver-link">← Volver al mapa galáctico</router-link>
    </nav>

    <header class="glass-card mundo-hero">
      <div class="hero-top">
        <span class="mundo-orbe" aria-hidden="true"></span>
        <div>
          <p class="etiqueta">Mundo {{ world.id }}</p>
          <h1>{{ world.name }}</h1>
        </div>
      </div>
      <p v-if="world.subtitle && world.subtitle !== world.name" class="subtitulo">
        {{ world.subtitle }}
      </p>
      <p v-if="world.intro" class="intro">{{ world.intro }}</p>
      <p v-else class="pendiente">Introducción: Contenido pendiente</p>
    </header>

    <section class="glass-card bloque">
      <h2>Juego</h2>
      <p v-for="(line, index) in world.gameLines" :key="index">{{ line }}</p>
      <p v-if="world.gameUrl" class="accion-juego">
        <a
          :href="world.gameUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-jugar"
        >
          Jugar
        </a>
      </p>
      <p v-else class="pendiente">Enlace del juego: Contenido pendiente</p>
    </section>

    <section class="glass-card bloque">
      <h2>Información</h2>
      <template v-if="world.infoBlocks.length">
        <template v-for="(block, index) in world.infoBlocks" :key="index">
          <h3 v-if="block.type === 'heading'" class="info-subtitulo">{{ block.text }}</h3>
          <p v-else>{{ block.text }}</p>
        </template>
      </template>
      <p v-else class="pendiente">Contenido pendiente</p>
    </section>

    <section v-if="world.pendingMedia.length" class="glass-card bloque">
      <h2>Recursos multimedia</h2>
      <ul class="lista-pendientes">
        <li v-for="(item, index) in world.pendingMedia" :key="index" class="pendiente">
          {{ item }}
        </li>
      </ul>
    </section>
  </article>

  <section v-else class="glass-card">
    <p>Mundo no encontrado.</p>
    <router-link to="/" class="volver-link">Volver al inicio</router-link>
  </section>
</template>

<style scoped>
.mundo-vista {
  --acento: var(--mundo-1);
  --sobre-acento: #0b0b1e;
}

.mundo-1 {
  --acento: var(--mundo-1);
  --sobre-acento: #0b0b1e;
}
.mundo-2 {
  --acento: var(--mundo-2);
  --sobre-acento: #f4f1ff;
}
.mundo-3 {
  --acento: var(--mundo-3);
  --sobre-acento: #0b0b1e;
}
.mundo-4 {
  --acento: var(--mundo-4);
  --sobre-acento: #0b0b1e;
}
.mundo-5 {
  --acento: var(--mundo-5);
  --sobre-acento: #0b0b1e;
}
.mundo-6 {
  --acento: var(--mundo-6);
  --sobre-acento: #0b0b1e;
}

.navegacion {
  margin-bottom: 1.25rem;
}

.volver-link {
  display: inline-block;
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 600;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.volver-link:hover,
.volver-link:focus-visible {
  color: var(--text-primary);
  border-color: rgba(244, 241, 255, 0.4);
  outline: none;
}

.hero-top {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.mundo-orbe {
  flex-shrink: 0;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--acento);
  box-shadow: inset -7px -7px 14px rgba(11, 11, 30, 0.35);
}

.etiqueta {
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
  margin-bottom: 0.15rem;
}

.mundo-hero h1 {
  margin-bottom: 0;
}

.subtitulo {
  color: var(--text-secondary);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.intro {
  margin-bottom: 0;
}

.bloque {
  margin-top: 1.25rem;
}

.info-subtitulo {
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
}

.info-subtitulo:first-child {
  margin-top: 0;
}

.accion-juego {
  margin-top: 1rem;
  margin-bottom: 0;
}

.btn-jugar {
  display: inline-block;
  font-family: var(--font-title);
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--sobre-acento);
  background: var(--acento);
  padding: 0.65rem 1.5rem;
  border: 3px solid var(--bg-noche);
  border-radius: 0.35rem;
  box-shadow: 4px 4px 0 var(--bg-noche), 0 0 0 2px var(--text-primary);
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.btn-jugar:hover,
.btn-jugar:focus-visible {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--bg-noche), 0 0 0 2px var(--text-primary);
  outline: none;
}

.btn-jugar:active {
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 var(--bg-noche), 0 0 0 2px var(--text-primary);
}

.lista-pendientes {
  margin: 0;
  padding-left: 1.25rem;
}
</style>
