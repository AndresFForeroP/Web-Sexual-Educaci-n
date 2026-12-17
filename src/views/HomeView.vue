<script setup>
import { ref } from 'vue'
import ImageCarousel from '../components/ImageCarousel.vue'
import PlanetNode from '../components/PlanetNode.vue'
import { areAllWorldsCompleted, isWorldUnlocked } from '../data/progress'
import { introContent, PLANET_STYLES, worlds } from '../data/worlds'

const showVideo = ref(false)
</script>

<template>
  <section class="inicio">
    <section class="glass-card introduccion" aria-labelledby="intro-titulo">
      <h1 id="intro-titulo">{{ introContent.title || 'Introducción' }}</h1>
      <p v-if="introContent.text">{{ introContent.text }}</p>

      <div v-if="introContent.videoId" class="video-marco">
        <iframe
          v-if="showVideo"
          :src="`https://drive.google.com/file/d/${introContent.videoId}/preview`"
          title="Video de introducción"
          allow="autoplay"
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
      </div>

      <div v-for="(videoSrc, index) in introContent.localVideos" :key="index" class="video-marco">
        <video :src="videoSrc" controls preload="metadata" aria-label="Video de introducción"></video>
      </div>

      <div v-if="introContent.images.length" class="intro-imagen">
        <ImageCarousel :images="introContent.images" />
      </div>
    </section>

    <section class="galaxia-bloque" aria-labelledby="mapa-titulo">
      <h2 id="mapa-titulo">Mapa galáctico</h2>
      <p v-if="areAllWorldsCompleted()" class="aviso-final">
        <router-link to="/final" class="link-final">
          ¡Completaste todos los mundos! Ver pantalla final
        </router-link>
      </p>
      <div class="mapa-galaxia">
        <div
          v-for="world in worlds"
          :key="world.id"
          :class="['galaxia-nodo', `nodo-${world.id}`]"
        >
          <PlanetNode
            :id="world.id"
            :name="world.name"
            :locked="!isWorldUnlocked(world.id)"
            v-bind="PLANET_STYLES[world.id]"
          />
        </div>
      </div>
    </section>
  </section>
</template>

<style scoped>
.inicio {
  max-width: 960px;
  margin: 0 auto;
}

.introduccion {
  margin-bottom: 2.25rem;
}

.video-marco {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-top: 1.25rem;
  border-radius: 0.9rem;
  overflow: hidden;
  border: 1px solid var(--glass-border);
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

.intro-imagen {
  margin-top: 1.25rem;
}

.galaxia-bloque h2 {
  text-align: center;
  margin-bottom: 1.5rem;
}

.aviso-final {
  text-align: center;
  margin-bottom: 1.5rem;
}

.link-final {
  display: inline-block;
  font-family: var(--font-title);
  font-weight: 600;
  text-decoration: none;
  color: var(--bg-noche);
  background: var(--mundo-5);
  padding: 0.6rem 1.3rem;
  border-radius: 999px;
}

.link-final:focus-visible {
  outline: 3px solid var(--text-primary);
  outline-offset: 3px;
}

.mapa-galaxia {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  padding: 0.5rem 0.75rem 2rem;
}

.galaxia-nodo:nth-child(odd) {
  align-self: flex-start;
  margin-left: 4%;
}

.galaxia-nodo:nth-child(even) {
  align-self: flex-end;
  margin-right: 4%;
}

@media (min-width: 768px) {
  .mapa-galaxia {
    display: block;
    position: relative;
    min-height: 540px;
    padding: 0;
  }

  .galaxia-nodo {
    position: absolute;
    transform: translate(-50%, -50%);
    margin: 0;
  }

  .galaxia-nodo:nth-child(odd),
  .galaxia-nodo:nth-child(even) {
    margin: 0;
  }

  .nodo-1 {
    left: 18%;
    top: 22%;
  }
  .nodo-2 {
    left: 52%;
    top: 16%;
  }
  .nodo-3 {
    left: 83%;
    top: 28%;
  }
  .nodo-4 {
    left: 25%;
    top: 68%;
  }
  .nodo-5 {
    left: 56%;
    top: 76%;
  }
  .nodo-6 {
    left: 82%;
    top: 66%;
  }
}
</style>
