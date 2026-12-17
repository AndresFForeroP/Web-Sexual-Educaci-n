<script setup>
defineProps({
  id: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  color: {
    type: String,
    required: true,
  },
  glow: {
    type: String,
    default: 'rgba(244, 241, 255, 0.25)',
  },
  size: {
    type: String,
    default: '92px',
  },
  texture: {
    type: String,
    default: 'bands',
  },
  ring: {
    type: Boolean,
    default: false,
  },
  moon: {
    type: Boolean,
    default: false,
  },
  delay: {
    type: String,
    default: '0s',
  },
  clickable: {
    type: Boolean,
    default: true,
  },
  showLabel: {
    type: Boolean,
    default: true,
  },
  locked: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <component
    :is="clickable && !locked ? 'router-link' : 'div'"
    :to="clickable && !locked ? `/mundo/${id}` : undefined"
    :class="['planet-link', { 'planet-static': !clickable || locked, 'planet-locked': locked }]"
    :aria-label="
      clickable
        ? locked
          ? `Mundo ${id}: ${name} (Completa el Mundo ${id - 1} para desbloquear)`
          : `Explorar Mundo ${id}: ${name}`
        : undefined
    "
    :aria-disabled="locked ? 'true' : undefined"
    :style="{
      '--planet-size': size,
      '--planet-color': color,
      '--planet-glow': glow,
      '--float-delay': delay,
    }"
  >
    <span class="planet-stage">
      <span v-if="ring" class="planet-ring" aria-hidden="true"></span>
      <span class="planet-sphere" :class="`tex-${texture}`" aria-hidden="true">
        <span class="planet-texture"></span>
        <span class="planet-atmosphere"></span>
      </span>
      <span v-if="moon" class="planet-moon-orbit" aria-hidden="true">
        <span class="planet-moon"></span>
      </span>
      <span v-if="locked" class="planet-lock" aria-hidden="true">🔒</span>
    </span>

    <span v-if="showLabel" class="planet-label">
      <span class="planet-id">Mundo {{ id }}</span>
      <span class="planet-name">{{ name }}</span>
      <span v-if="locked" class="planet-lock-text">Completa el Mundo {{ id - 1 }} para desbloquear</span>
    </span>
  </component>
</template>

<style scoped>
.planet-link {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  color: var(--text-primary);
  padding: 0.5rem;
  border-radius: 1rem;
  transition: transform 0.25s ease;
}

.planet-link:focus-visible {
  outline: 3px solid var(--text-primary);
  outline-offset: 4px;
}

.planet-stage {
  position: relative;
  width: var(--planet-size);
  height: var(--planet-size);
  display: grid;
  place-items: center;
  animation: float-planet 5.5s ease-in-out var(--float-delay) infinite alternate;
  transition: transform 0.25s ease, filter 0.25s ease;
}

.planet-link:hover .planet-stage,
.planet-link:focus-visible .planet-stage {
  transform: scale(1.09);
  filter: drop-shadow(0 0 14px var(--planet-glow));
}

.planet-static:hover .planet-stage {
  transform: none;
  filter: none;
}

.planet-locked {
  cursor: not-allowed;
  opacity: 0.52;
}

.planet-locked .planet-sphere {
  filter: grayscale(0.75);
}

.planet-lock {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 1.5rem;
  z-index: 3;
  text-shadow: 0 2px 8px rgba(11, 11, 30, 0.9);
}

.planet-lock-text {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 0.15rem;
}

.planet-sphere {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: var(--planet-color);
  box-shadow:
    inset -14px -16px 24px rgba(11, 11, 30, 0.68),
    inset 7px 7px 16px rgba(255, 255, 255, 0.26),
    0 0 22px var(--planet-glow);
}

.planet-texture {
  position: absolute;
  inset: -15%;
  width: 230%;
  height: 130%;
  opacity: 0.45;
  animation: spin-texture 18s linear infinite;
}

.tex-bands .planet-texture {
  background: repeating-linear-gradient(
    -12deg,
    rgba(255, 255, 255, 0.24) 0 10px,
    transparent 10px 22px,
    rgba(11, 11, 30, 0.22) 22px 30px
  );
}

.tex-spots .planet-texture {
  background-image:
    radial-gradient(circle at 22% 35%, rgba(255, 255, 255, 0.35) 0 12%, transparent 14%),
    radial-gradient(circle at 65% 58%, rgba(11, 11, 30, 0.28) 0 15%, transparent 17%),
    radial-gradient(circle at 42% 72%, rgba(255, 255, 255, 0.25) 0 8%, transparent 10%),
    radial-gradient(circle at 80% 28%, rgba(11, 11, 30, 0.2) 0 10%, transparent 12%);
  background-size: 50% 100%;
}

.tex-crater .planet-texture {
  background-image:
    radial-gradient(circle at 30% 40%, rgba(11, 11, 30, 0.3) 0 11%, rgba(255, 255, 255, 0.22) 12%, transparent 15%),
    radial-gradient(circle at 68% 30%, rgba(11, 11, 30, 0.26) 0 8%, rgba(255, 255, 255, 0.2) 9%, transparent 12%),
    radial-gradient(circle at 52% 70%, rgba(11, 11, 30, 0.28) 0 13%, rgba(255, 255, 255, 0.18) 14%, transparent 17%);
  background-size: 50% 100%;
}

.tex-swirl .planet-texture {
  background: repeating-radial-gradient(
    circle at 35% 50%,
    rgba(255, 255, 255, 0.25) 0 8px,
    transparent 8px 18px,
    rgba(11, 11, 30, 0.18) 18px 24px
  );
}

.tex-waves .planet-texture {
  background: repeating-linear-gradient(
    8deg,
    rgba(255, 255, 255, 0.22) 0 6px,
    rgba(11, 11, 30, 0.16) 6px 14px,
    transparent 14px 24px
  );
}

.tex-rainbow .planet-texture {
  background: repeating-linear-gradient(
    -15deg,
    rgba(255, 154, 162, 0.55) 0 10px,
    rgba(255, 218, 193, 0.55) 10px 20px,
    rgba(181, 234, 215, 0.55) 20px 30px,
    rgba(199, 206, 234, 0.55) 30px 40px
  );
  opacity: 0.7;
}

.planet-atmosphere {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(
    circle at 30% 28%,
    rgba(255, 255, 255, 0.34) 0%,
    transparent 45%,
    rgba(11, 11, 30, 0.45) 100%
  );
  box-shadow: inset 0 0 12px rgba(244, 241, 255, 0.35);
}

.planet-ring {
  position: absolute;
  width: 158%;
  height: 44%;
  border-radius: 50%;
  border: 6px solid rgba(244, 241, 255, 0.48);
  box-shadow:
    0 0 10px var(--planet-glow),
    inset 0 0 6px rgba(11, 11, 30, 0.4);
  transform: rotate(-18deg);
  pointer-events: none;
  z-index: 2;
  mask-image: linear-gradient(to bottom, transparent 0 38%, #000 42% 100%);
  -webkit-mask-image: linear-gradient(to bottom, transparent 0 38%, #000 42% 100%);
}

.planet-moon-orbit {
  position: absolute;
  width: 145%;
  height: 145%;
  border-radius: 50%;
  animation: orbit-moon 9s linear infinite;
  pointer-events: none;
}

.planet-moon {
  position: absolute;
  top: 6%;
  left: 50%;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #ffffff, #b8b3d9 70%, #4b4570);
  box-shadow: 0 0 8px rgba(244, 241, 255, 0.5);
}

.planet-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 160px;
}

.planet-id {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.planet-name {
  font-family: var(--font-title);
  font-size: 1.05rem;
  line-height: 1.2;
  color: var(--text-primary);
}

@keyframes float-planet {
  from {
    transform: translateY(-5px);
  }
  to {
    transform: translateY(6px);
  }
}

@keyframes spin-texture {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes orbit-moon {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .planet-stage,
  .planet-texture,
  .planet-moon-orbit {
    animation: none;
  }
}
</style>
