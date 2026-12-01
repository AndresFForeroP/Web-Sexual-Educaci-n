<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  images: {
    type: Array,
    required: true,
  },
  glowColor: {
    type: String,
    default: 'rgba(244, 241, 255, 0.25)',
  },
  autoplayInterval: {
    type: Number,
    default: 0,
  },
})

const currentIndex = ref(0)
const isPaused = ref(false)
let touchStartX = 0
let timer = null

function clearTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function startTimer() {
  clearTimer()
  if (props.autoplayInterval > 0 && props.images.length > 1) {
    timer = setInterval(() => {
      if (!isPaused.value) next()
    }, props.autoplayInterval)
  }
}

watch(
  () => [props.images, props.autoplayInterval],
  () => {
    currentIndex.value = 0
    startTimer()
  }
)

onMounted(startTimer)
onUnmounted(clearTimer)

function prev() {
  currentIndex.value = (currentIndex.value - 1 + props.images.length) % props.images.length
}

function next() {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

function onTouchStart(event) {
  touchStartX = event.touches[0].clientX
}

function onTouchEnd(event) {
  const delta = event.changedTouches[0].clientX - touchStartX
  if (Math.abs(delta) > 40) {
    if (delta > 0) prev()
    else next()
  }
}
</script>

<template>
  <div
    v-if="images.length"
    class="galeria-marco"
    :style="{ '--marco-glow': glowColor }"
    :tabindex="images.length > 1 ? 0 : undefined"
    role="region"
    aria-label="Galería de imágenes"
    @keydown.left.prevent="images.length > 1 && prev()"
    @keydown.right.prevent="images.length > 1 && next()"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @touchstart.passive="images.length > 1 && onTouchStart($event)"
    @touchend.passive="images.length > 1 && onTouchEnd($event)"
  >
    <div class="pista" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
      <div v-for="(img, index) in images" :key="index" class="slide">
        <div
          class="slide-bg"
          :style="{ backgroundImage: `url(${img.src})` }"
          aria-hidden="true"
        ></div>
        <img :src="img.src" :alt="img.alt" loading="lazy" />
      </div>
    </div>

    <template v-if="images.length > 1">
      <button
        type="button"
        class="ctrl ctrl-prev"
        aria-label="Imagen anterior"
        @click="prev"
      >
        ‹
      </button>
      <button
        type="button"
        class="ctrl ctrl-next"
        aria-label="Imagen siguiente"
        @click="next"
      >
        ›
      </button>

      <div class="puntos" role="tablist" aria-label="Seleccionar imagen">
        <button
          v-for="(_, index) in images"
          :key="index"
          type="button"
          class="punto"
          :class="{ activo: index === currentIndex }"
          :aria-label="`Imagen ${index + 1} de ${images.length}`"
          :aria-current="index === currentIndex ? 'true' : undefined"
          @click="currentIndex = index"
        ></button>
      </div>
    </template>
  </div>
</template>

<style scoped>
.galeria-marco {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 420px;
  border-radius: 1rem;
  overflow: hidden;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  box-shadow: 0 0 22px var(--marco-glow);
}

.galeria-marco:focus-visible {
  outline: 3px solid var(--text-primary);
  outline-offset: 4px;
}

.pista {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.35s ease;
}

.slide {
  position: relative;
  flex: 0 0 100%;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.slide-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: blur(18px) brightness(0.55);
  transform: scale(1.12);
}

.slide img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.ctrl {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid var(--glass-border);
  background: rgba(11, 11, 30, 0.72);
  color: var(--text-primary);
  font-size: 1.5rem;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.ctrl-prev {
  left: 0.65rem;
}

.ctrl-next {
  right: 0.65rem;
}

.ctrl:hover,
.ctrl:focus-visible {
  background: rgba(26, 18, 64, 0.92);
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}

.puntos {
  position: absolute;
  left: 50%;
  bottom: 0.65rem;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  padding: 0.35rem 0.6rem;
  border-radius: 999px;
  background: rgba(11, 11, 30, 0.65);
}

.punto {
  width: 0.65rem;
  height: 0.65rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--text-secondary);
  opacity: 0.55;
  cursor: pointer;
}

.punto.activo {
  background: var(--text-primary);
  opacity: 1;
  transform: scale(1.2);
}

.punto:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .pista {
    transition: none;
  }
}
</style>
