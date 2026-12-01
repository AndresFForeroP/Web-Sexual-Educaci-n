<script setup>
import { worlds } from '../data/worlds'
</script>

<template>
  <section class="inicio">
    <header class="cabecera">
      <h1>Educación Sexual</h1>
    </header>

    <section class="glass-card bloque">
      <h2>Introducción</h2>
      <p class="pendiente">Contenido pendiente</p>
    </section>

    <section class="bloque">
      <h2>Mapa galáctico</h2>
      <ul class="mapa-grid">
        <li v-for="world in worlds" :key="world.id">
          <router-link :to="`/mundo/${world.id}`" :class="['glass-card', 'planeta-card', `mundo-${world.id}`]">
            <span class="planeta-orbe" aria-hidden="true"></span>
            <span class="planeta-meta">Mundo {{ world.id }}</span>
            <span class="planeta-nombre">{{ world.name }}</span>
          </router-link>
        </li>
      </ul>
    </section>
  </section>
</template>

<style scoped>
.cabecera {
  margin-bottom: 1.25rem;
}

.bloque {
  margin-top: 1.5rem;
}

.mapa-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.planeta-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.planeta-card:hover,
.planeta-card:focus-visible {
  transform: translateY(-3px);
  border-color: rgba(244, 241, 255, 0.38);
  outline: none;
}

.planeta-orbe {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  margin-bottom: 0.35rem;
  box-shadow: inset -6px -6px 12px rgba(11, 11, 30, 0.35);
}

.planeta-meta {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.planeta-nombre {
  font-family: var(--font-title);
  font-size: 1.2rem;
  color: var(--text-primary);
}

.mundo-1 .planeta-orbe {
  background: radial-gradient(circle at 30% 30%, #7ae7dc, var(--mundo-1));
}
.mundo-2 .planeta-orbe {
  background: radial-gradient(circle at 30% 30%, #8ea4ff, var(--mundo-2));
}
.mundo-3 .planeta-orbe {
  background: radial-gradient(circle at 30% 30%, #f48ec5, var(--mundo-3));
}
.mundo-4 .planeta-orbe {
  background: radial-gradient(circle at 30% 30%, #ffad99, var(--mundo-4));
}
.mundo-5 .planeta-orbe {
  background: radial-gradient(circle at 30% 30%, #fbe088, var(--mundo-5));
}
.mundo-6 .planeta-orbe {
  background: var(--mundo-6);
}

@media (min-width: 600px) {
  .mapa-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 900px) {
  .mapa-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
