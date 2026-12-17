<script setup>
import PlanetNode from '../components/PlanetNode.vue'
import { PLANET_STYLES, worlds } from '../data/worlds'

const SPARKLES = [
  { left: '8%', delay: '0s', duration: '5.2s', color: 'var(--mundo-1)' },
  { left: '18%', delay: '-1.4s', duration: '6.1s', color: 'var(--mundo-2)' },
  { left: '29%', delay: '-2.8s', duration: '5.6s', color: 'var(--mundo-3)' },
  { left: '42%', delay: '-0.9s', duration: '6.4s', color: 'var(--mundo-4)' },
  { left: '55%', delay: '-3.3s', duration: '5.4s', color: 'var(--mundo-5)' },
  { left: '68%', delay: '-1.9s', duration: '6.0s', color: '#b5ead7' },
  { left: '79%', delay: '-4.1s', duration: '5.8s', color: 'var(--mundo-1)' },
  { left: '90%', delay: '-2.2s', duration: '6.3s', color: 'var(--mundo-3)' },
]
</script>

<template>
  <section class="final-vista" aria-labelledby="final-titulo">
    <div class="destellos" aria-hidden="true">
      <span
        v-for="(s, index) in SPARKLES"
        :key="index"
        class="destello"
        :style="{
          left: s.left,
          animationDelay: s.delay,
          animationDuration: s.duration,
          '--sparkle-color': s.color,
        }"
      ></span>
    </div>

    <div class="glass-card final-card">
      <div class="planetas-fila" aria-hidden="true">
        <PlanetNode
          v-for="world in worlds"
          :key="world.id"
          :id="world.id"
          :name="world.name"
          v-bind="PLANET_STYLES[world.id]"
          size="48px"
          :clickable="false"
          :show-label="false"
        />
      </div>

      <p class="final-etiqueta">Misión completada</p>
      <h1 id="final-titulo">¡Completaste todos los mundos!</h1>
      <p class="final-texto">
        Has recorrido la galaxia completa, explorado cada tema y superado todas las actividades.
        Llevas contigo información clara para tomar decisiones informadas, cuidarte y respetar la
        diversidad.
      </p>

      <router-link to="/" class="btn-mapa">
        Volver al mapa galáctico
      </router-link>
    </div>
  </section>
</template>

<style scoped>
.final-vista {
  position: relative;
  min-height: 75vh;
  display: grid;
  place-items: center;
  padding: 1rem 0;
}

.destellos {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.destello {
  position: absolute;
  top: -12px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--sparkle-color);
  opacity: 0;
  animation-name: caer-suave;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes caer-suave {
  0% {
    transform: translateY(0) scale(0.8);
    opacity: 0;
  }
  15% {
    opacity: 0.55;
  }
  85% {
    opacity: 0.4;
  }
  100% {
    transform: translateY(102vh) scale(1.1);
    opacity: 0;
  }
}

.final-card {
  position: relative;
  z-index: 1;
  max-width: 720px;
  width: 100%;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  box-shadow:
    0 8px 32px rgba(5, 4, 18, 0.4),
    0 0 36px rgba(46, 196, 182, 0.16);
}

.planetas-fila {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem;
  margin-bottom: 0.25rem;
}

.final-etiqueta {
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--mundo-5);
  margin: 0;
}

.final-card h1 {
  margin: 0;
}

.final-texto {
  max-width: 56ch;
  color: var(--text-secondary);
  font-size: 1.05rem;
  margin: 0;
}

.btn-mapa {
  margin-top: 0.5rem;
  display: inline-block;
  font-family: var(--font-title);
  font-size: 1.05rem;
  font-weight: 700;
  text-decoration: none;
  color: var(--bg-noche);
  background: var(--text-primary);
  padding: 0.75rem 1.65rem;
  border-radius: 999px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-mapa:hover,
.btn-mapa:focus-visible {
  transform: translateY(-2px);
  box-shadow: 0 0 20px rgba(244, 241, 255, 0.35);
  outline: 2px solid var(--mundo-1);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .destello {
    animation: none;
    opacity: 0.25;
    top: 18%;
  }
}
</style>
