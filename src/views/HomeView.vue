<script setup>
import { worlds } from '../data/worlds'
</script>

<template>
  <section>
    <h1>Educación Sexual</h1>

    <section class="bloque">
      <h2>Introducción</h2>
      <p class="pendiente">Contenido pendiente</p>
    </section>

    <section class="bloque">
      <h2>Mapa galáctico</h2>
      <ul class="lista-mundos">
        <li v-for="world in worlds" :key="world.id">
          <router-link :to="`/mundo/${world.id}`">
            Mundo {{ world.id }}: {{ world.name }}
          </router-link>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.bloque {
  margin-top: 1.5rem;
}

.lista-mundos {
  padding-left: 1.25rem;
}

.lista-mundos li {
  margin: 0.5rem 0;
}

.pendiente {
  font-style: italic;
}
</style>
