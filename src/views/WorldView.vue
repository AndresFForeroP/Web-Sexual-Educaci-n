<script setup>
import { computed, ref, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import PlanetNode from '../components/PlanetNode.vue'
import { getWorldById, PLANET_STYLES } from '../data/worlds'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const showVideo = ref(false)
const world = computed(() => getWorldById(props.id))

watch(
  () => props.id,
  () => {
    showVideo.value = false
  }
)

watchEffect(() => {
  if (!world.value) {
    router.replace('/')
  }
})
</script>

<template>
  <article v-if="world" :class="['mundo-vista', `mundo-${world.id}`]">
    <header class="glass-card mundo-hero">
      <div class="hero-top">
        <PlanetNode
          :id="world.id"
          :name="world.name"
          v-bind="PLANET_STYLES[world.id]"
          size="76px"
          :clickable="false"
          :show-label="false"
        />
        <div>
          <p class="etiqueta">Mundo {{ world.id }}</p>
          <h1>{{ world.name }}</h1>
          <p v-if="world.subtitle && world.subtitle !== world.name" class="subtitulo">
            {{ world.subtitle }}
          </p>
        </div>
      </div>

      <router-link to="/" class="volver-link">← Volver al mapa</router-link>
    </header>

    <section class="glass-card bloque texto-mundo">
      <p v-if="world.intro" class="intro">{{ world.intro }}</p>
      <template v-if="world.infoBlocks.length">
        <template v-for="(block, index) in world.infoBlocks" :key="index">
          <h2 v-if="block.type === 'heading'" class="info-subtitulo">{{ block.text }}</h2>
          <p v-else>{{ block.text }}</p>
        </template>
      </template>
      <p v-if="!world.intro && !world.infoBlocks.length" class="pendiente">Contenido pendiente</p>
    </section>

    <section class="glass-card bloque">
      <h2>Video</h2>
      <div class="video-marco">
        <template v-if="world.youtubeId">
          <iframe
            v-if="showVideo"
            :src="`https://www.youtube-nocookie.com/embed/${world.youtubeId}`"
            :title="`Video de ${world.name}`"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
          <button
            v-else
            type="button"
            class="video-boton"
            @click="showVideo = true"
          >
            Reproducir video
          </button>
        </template>
        <p v-else class="pendiente video-pendiente">Contenido pendiente</p>
      </div>
    </section>

    <section class="glass-card bloque">
      <h2>Entrar al juego</h2>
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
      <p v-else class="pendiente">Contenido pendiente</p>
    </section>
  </article>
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

.mundo-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
}

.hero-top {
  display: flex;
  align-items: center;
  gap: 1rem;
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
  margin-top: 0.25rem;
  margin-bottom: 0;
}

.volver-link {
  display: inline-block;
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 600;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--glass-border);
  background: rgba(11, 11, 30, 0.35);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.volver-link:hover,
.volver-link:focus-visible {
  color: var(--text-primary);
  border-color: rgba(244, 241, 255, 0.45);
  outline: none;
}

.bloque {
  margin-top: 1.25rem;
}

.texto-mundo {
  font-size: 1.05rem;
  line-height: 1.75;
}

.intro {
  font-weight: 600;
}

.info-subtitulo {
  font-size: 1.2rem;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
}

.video-marco {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.9rem;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  background: rgba(11, 11, 30, 0.65);
  display: grid;
  place-items: center;
}

.video-marco iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.video-boton {
  font-family: var(--font-title);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--bg-noche);
  background: var(--text-primary);
  border: 0;
  border-radius: 999px;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
}

.video-boton:focus-visible {
  outline: 3px solid var(--mundo-1);
  outline-offset: 4px;
}

.video-pendiente {
  margin: 0;
  padding: 1rem;
  text-align: center;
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
</style>
