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
  <article v-if="world">
    <nav class="navegacion">
      <router-link to="/">Volver al mapa galáctico</router-link>
    </nav>

    <header>
      <p class="etiqueta">Mundo {{ world.id }}</p>
      <h1>{{ world.name }}</h1>
      <p v-if="world.subtitle && world.subtitle !== world.name">{{ world.subtitle }}</p>
      <p v-if="world.intro">{{ world.intro }}</p>
      <p v-else class="pendiente">Introducción: Contenido pendiente</p>
    </header>

    <section class="bloque">
      <h2>Juego</h2>
      <p v-for="(line, index) in world.gameLines" :key="index">{{ line }}</p>
      <p v-if="world.gameUrl">
        <a :href="world.gameUrl" target="_blank" rel="noopener noreferrer">
          {{ world.gameUrl }}
        </a>
      </p>
      <p v-else class="pendiente">Enlace del juego: Contenido pendiente</p>
    </section>

    <section class="bloque">
      <h2>Información</h2>
      <template v-if="world.infoBlocks.length">
        <template v-for="(block, index) in world.infoBlocks" :key="index">
          <h3 v-if="block.type === 'heading'">{{ block.text }}</h3>
          <p v-else>{{ block.text }}</p>
        </template>
      </template>
      <p v-else class="pendiente">Contenido pendiente</p>
    </section>

    <section v-if="world.pendingMedia.length" class="bloque">
      <h2>Recursos multimedia</h2>
      <ul>
        <li v-for="(item, index) in world.pendingMedia" :key="index" class="pendiente">
          {{ item }}
        </li>
      </ul>
    </section>
  </article>

  <section v-else>
    <p>Mundo no encontrado.</p>
    <router-link to="/">Volver al inicio</router-link>
  </section>
</template>

<style scoped>
.navegacion {
  margin-bottom: 1rem;
}

.etiqueta {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.bloque {
  margin-top: 1.5rem;
}

.pendiente {
  font-style: italic;
}
</style>
