<script setup>
import { computed, reactive, watch, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import ImageCarousel from '../components/ImageCarousel.vue'
import PlanetNode from '../components/PlanetNode.vue'
import WorldActivity from '../components/WorldActivity.vue'
import WorldSidebar from '../components/WorldSidebar.vue'
import { areAllWorldsCompleted, isWorldCompleted, markWorldCompleted } from '../data/progress'
import { getWorldById, PLANET_STYLES } from '../data/worlds'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const router = useRouter()
const activeYoutube = reactive({})
const world = computed(() => getWorldById(props.id))
const nextWorld = computed(() => (world.value && world.value.id < 6 ? getWorldById(world.value.id + 1) : null))
const isCurrentWorldCompleted = computed(() => Boolean(world.value && isWorldCompleted(world.value.id)))
const hasMediaColumn = computed(
  () =>
    Boolean(
      world.value &&
        (world.value.images.length || world.value.localVideos.length || world.value.youtubeIds.length)
    )
)

watch(
  () => props.id,
  () => {
    Object.keys(activeYoutube).forEach((key) => {
      delete activeYoutube[key]
    })
  }
)

watchEffect(() => {
  if (!world.value) {
    router.replace('/')
  }
})
</script>

<template>
  <div v-if="world" :class="['mundo-vista', `mundo-${world.id}`]">
    <WorldSidebar />

    <article class="mundo-contenido">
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

      <div :class="['mundo-grid', { 'con-multimedia': hasMediaColumn }]">
        <section v-if="world.intro || world.infoBlocks.length" class="glass-card texto-mundo">
          <p v-if="world.intro" class="intro">{{ world.intro }}</p>
          <template v-for="(block, index) in world.infoBlocks" :key="index">
            <h2 v-if="block.type === 'heading'" class="info-subtitulo">{{ block.text }}</h2>
            <p v-else-if="block.type === 'list-item'" class="info-item">• {{ block.text }}</p>
            <p v-else>{{ block.text }}</p>
          </template>
        </section>

        <div v-if="hasMediaColumn" class="columna-multimedia">
          <ImageCarousel
            v-if="world.images.length"
            :images="world.images"
            :glow-color="PLANET_STYLES[world.id].glow"
            :autoplay-interval="world.id === 1 ? 3500 : 0"
          />

          <section v-if="world.localVideos.length || world.youtubeIds.length" class="glass-card">
            <h2>Video</h2>
            <div class="videos-lista">
              <div
                v-for="(videoSrc, index) in world.localVideos"
                :key="`local-${index}`"
                class="video-marco"
              >
                <video :src="videoSrc" controls preload="metadata" :aria-label="`Video de ${world.name}`"></video>
              </div>

              <div
                v-for="(ytId, index) in world.youtubeIds"
                :key="ytId"
                class="video-marco"
              >
                <iframe
                  v-if="activeYoutube[ytId]"
                  :src="`https://www.youtube-nocookie.com/embed/${ytId}`"
                  :title="`Video ${index + 1} de ${world.name}`"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                ></iframe>
                <button
                  v-else
                  type="button"
                  class="video-boton"
                  @click="activeYoutube[ytId] = true"
                >
                  Reproducir video
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section v-if="world.comics.length" class="bloque comics-lista">
        <figure v-for="(comic, index) in world.comics" :key="index" class="comic-marco">
          <img :src="comic.src" :alt="comic.alt" loading="lazy" />
        </figure>
      </section>

      <section v-if="world.gameUrl" class="glass-card bloque">
        <h2>Entrar al juego</h2>
        <p v-for="(line, index) in world.gameLines" :key="index">{{ line }}</p>
        <p class="accion-juego">
          <a
            :href="world.gameUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-jugar"
          >
            <svg class="play-icon" viewBox="0 0 16 16" aria-hidden="true">
              <polygon points="3,2 14,8 3,14" fill="currentColor" />
            </svg>
            <span>Jugar</span>
          </a>
        </p>
      </section>

      <WorldActivity
        :world-id="world.id"
        :completed="isCurrentWorldCompleted"
        @completed="markWorldCompleted"
      />

      <div class="bloque">
        <template v-if="nextWorld">
          <router-link
            v-if="isCurrentWorldCompleted"
            :to="`/mundo/${nextWorld.id}`"
            class="glass-card btn-siguiente"
            :aria-label="`Ir al siguiente mundo: ${nextWorld.name}`"
          >
            <PlanetNode
              :id="nextWorld.id"
              :name="nextWorld.name"
              v-bind="PLANET_STYLES[nextWorld.id]"
              size="38px"
              :clickable="false"
              :show-label="false"
              delay="0s"
            />
            <span>Siguiente mundo: {{ nextWorld.name }}</span>
          </router-link>

          <div v-else class="glass-card btn-siguiente bloqueado" aria-live="polite">
            <PlanetNode
              :id="nextWorld.id"
              :name="nextWorld.name"
              v-bind="PLANET_STYLES[nextWorld.id]"
              size="38px"
              :clickable="false"
              :show-label="false"
              delay="0s"
            />
            <span>Completa la actividad para desbloquear el Mundo {{ nextWorld.id }}: {{ nextWorld.name }}</span>
          </div>
        </template>

        <template v-else>
          <router-link
            v-if="areAllWorldsCompleted()"
            to="/final"
            class="glass-card btn-siguiente"
            aria-label="Todos los mundos completados. Ir a la pantalla final"
          >
            <span>¡Recorrido completado! Ver pantalla final</span>
          </router-link>

          <router-link
            v-else-if="isCurrentWorldCompleted"
            to="/"
            class="glass-card btn-siguiente"
            aria-label="Mundo 6 completado. Volver al mapa galáctico"
          >
            <span>Completa los demás mundos para ver la pantalla final</span>
          </router-link>

          <div v-else class="glass-card btn-siguiente bloqueado" aria-live="polite">
            <span>Completa la actividad para desbloquear el final</span>
          </div>
        </template>
      </div>
    </article>
  </div>
</template>

<style scoped>
.mundo-vista {
  --acento: var(--mundo-1);
  --sobre-acento: #0b0b1e;
  --marco-glow: rgba(46, 196, 182, 0.45);
}

.mundo-1 {
  --acento: var(--mundo-1);
  --sobre-acento: #0b0b1e;
  --marco-glow: rgba(46, 196, 182, 0.45);
}
.mundo-2 {
  --acento: var(--mundo-2);
  --sobre-acento: #f4f1ff;
  --marco-glow: rgba(76, 111, 255, 0.45);
}
.mundo-3 {
  --acento: var(--mundo-3);
  --sobre-acento: #0b0b1e;
  --marco-glow: rgba(224, 72, 155, 0.45);
}
.mundo-4 {
  --acento: var(--mundo-4);
  --sobre-acento: #0b0b1e;
  --marco-glow: rgba(255, 122, 89, 0.45);
}
.mundo-5 {
  --acento: var(--mundo-5);
  --sobre-acento: #0b0b1e;
  --marco-glow: rgba(245, 197, 66, 0.45);
}
.mundo-6 {
  --acento: var(--mundo-6);
  --sobre-acento: #0b0b1e;
  --marco-glow: rgba(226, 240, 203, 0.45);
}

.mundo-contenido {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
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

.mundo-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.columna-multimedia {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.bloque {
  margin-top: 1.25rem;
}

.comics-lista {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.comic-marco {
  margin: 0;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  background: var(--glass-bg);
  box-shadow: 0 0 22px var(--marco-glow);
}

.comic-marco img {
  display: block;
  width: 100%;
  height: auto;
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

.info-item {
  padding-left: 0.85rem;
}

.videos-lista {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.video-marco {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 0.9rem;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  box-shadow: 0 0 20px var(--marco-glow);
  background: rgba(11, 11, 30, 0.65);
  display: grid;
  place-items: center;
}

.video-marco iframe,
.video-marco video {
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

.accion-juego {
  margin-top: 1.25rem;
  margin-bottom: 0.25rem;
  display: flex;
  justify-content: center;
}

.btn-jugar {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  font-family: var(--font-title);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--sobre-acento);
  background: var(--acento);
  padding: 0.9rem 2rem;
  border: 3px solid var(--bg-noche);
  border-radius: 0.45rem;
  box-shadow:
    5px 5px 0 var(--bg-noche),
    0 0 0 2px var(--text-primary),
    0 0 18px var(--marco-glow);
  animation: arcade-pulse 2.6s ease-in-out infinite;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}

.btn-jugar::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    120deg,
    transparent 25%,
    rgba(255, 255, 255, 0.45) 50%,
    transparent 75%
  );
  transform: translateX(-130%);
  animation: arcade-sheen 4.5s ease-in-out infinite;
  pointer-events: none;
}

.play-icon {
  width: 1em;
  height: 1em;
  flex-shrink: 0;
}

.btn-jugar:hover,
.btn-jugar:focus-visible {
  transform: translate(-2px, -2px) scale(1.03);
  box-shadow:
    7px 7px 0 var(--bg-noche),
    0 0 0 2px var(--text-primary),
    0 0 28px var(--marco-glow);
  outline: none;
}

.btn-jugar:active {
  transform: translate(3px, 3px);
  box-shadow:
    2px 2px 0 var(--bg-noche),
    0 0 0 2px var(--text-primary),
    0 0 12px var(--marco-glow);
}

@keyframes arcade-pulse {
  0%,
  100% {
    transform: translateY(0) scale(1);
    box-shadow:
      5px 5px 0 var(--bg-noche),
      0 0 0 2px var(--text-primary),
      0 0 14px var(--marco-glow);
  }
  50% {
    transform: translateY(-4px) scale(1.04);
    box-shadow:
      5px 9px 0 var(--bg-noche),
      0 0 0 2px var(--text-primary),
      0 0 28px var(--marco-glow);
  }
}

@keyframes arcade-sheen {
  0%,
  72% {
    transform: translateX(-130%);
  }
  100% {
    transform: translateX(130%);
  }
}

.btn-siguiente {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  text-decoration: none;
  font-family: var(--font-title);
  font-size: 1.15rem;
  color: var(--text-primary);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.btn-siguiente:hover,
.btn-siguiente:focus-visible {
  transform: translateY(-2px);
  border-color: rgba(244, 241, 255, 0.45);
  outline: none;
}

.btn-siguiente.bloqueado {
  opacity: 0.6;
  cursor: not-allowed;
  text-align: center;
  color: var(--text-secondary);
}

.btn-siguiente.bloqueado:hover {
  transform: none;
  border-color: var(--glass-border);
}

@media (min-width: 1100px) {
  .mundo-grid.con-multimedia {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
    align-items: start;
  }

  .columna-multimedia {
    position: sticky;
    top: 1.5rem;
  }
}

@media (min-width: 1120px) {
  .mundo-vista {
    padding-left: 230px;
  }

  .mundo-contenido {
    margin-inline: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .btn-jugar,
  .btn-jugar::after {
    animation: none;
  }
}
</style>
