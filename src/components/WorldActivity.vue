<script setup>
import { reactive, ref, watch } from 'vue'
import { WORLD_ACTIVITIES } from '../data/activities'

const props = defineProps({
  worldId: {
    type: Number,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['completed'])

const state = reactive({})
const selectedCard = ref(null)
const checked = ref(false)
const feedback = ref('')
const isSuccess = ref(false)

function initState() {
  Object.keys(state).forEach((key) => delete state[key])
  selectedCard.value = null
  checked.value = false
  feedback.value = ''
  isSuccess.value = props.completed

  const worldData = WORLD_ACTIVITIES[props.worldId]
  if (!worldData) return

  for (const act of worldData.activities) {
    if (act.type === 'match') {
      state[act.id] = act.items.map(() => '')
    } else if (act.type === 'fill') {
      state[act.id] = act.sentences.map((s) => s.answers.map(() => ''))
    } else if (act.type === 'classify') {
      state[act.id] = act.cards.map(() => '')
    } else if (act.type === 'order') {
      state[act.id] = [...act.items]
    } else if (act.type === 'choice') {
      state[act.id] = ''
    }
  }
}

watch(() => props.worldId, initState, { immediate: true })

function assignCard(actId, cardIndex, category) {
  if (!state[actId]) return
  state[actId][cardIndex] = category
  selectedCard.value = null
}

function onDropCard(event, actId, category) {
  const raw = event.dataTransfer?.getData('text/plain')
  if (!raw) return
  const [sourceActId, indexStr] = raw.split(':')
  if (sourceActId === actId) {
    assignCard(actId, Number(indexStr), category)
  }
}

function onDragStart(event, actId, cardIndex) {
  event.dataTransfer?.setData('text/plain', `${actId}:${cardIndex}`)
}

function moveOrderItem(actId, index, delta) {
  const list = state[actId]
  const target = index + delta
  if (target < 0 || target >= list.length) return
  const [item] = list.splice(index, 1)
  list.splice(target, 0, item)
}

function isItemInvalid(act, keyA, keyB) {
  if (!checked.value) return false
  if (act.type === 'match') {
    return state[act.id][keyA] !== act.items[keyA].answer
  }
  if (act.type === 'fill') {
    return state[act.id][keyA][keyB] !== act.sentences[keyA].answers[keyB]
  }
  if (act.type === 'classify') {
    return state[act.id][keyA] !== act.cards[keyA].answer
  }
  if (act.type === 'order') {
    return state[act.id][keyA] !== act.answer[keyA]
  }
  if (act.type === 'choice') {
    return state[act.id] !== act.answer
  }
  return false
}

function verifyAnswers() {
  const worldData = WORLD_ACTIVITIES[props.worldId]
  if (!worldData) return

  checked.value = true
  let allCorrect = true

  for (const act of worldData.activities) {
    if (act.type === 'match') {
      if (act.items.some((item, i) => state[act.id][i] !== item.answer)) allCorrect = false
    } else if (act.type === 'fill') {
      if (
        act.sentences.some((s, si) =>
          s.answers.some((ans, ai) => state[act.id][si][ai] !== ans)
        )
      ) {
        allCorrect = false
      }
    } else if (act.type === 'classify') {
      if (act.cards.some((card, i) => state[act.id][i] !== card.answer)) allCorrect = false
    } else if (act.type === 'order') {
      if (act.answer.some((ans, i) => state[act.id][i] !== ans)) allCorrect = false
    } else if (act.type === 'choice') {
      if (state[act.id] !== act.answer) allCorrect = false
    }
  }

  isSuccess.value = allCorrect
  if (allCorrect) {
    feedback.value =
      props.worldId < 6
        ? `¡Excelente! Completaste la actividad y desbloqueaste el Mundo ${props.worldId + 1}.`
        : '¡Felicitaciones! Has completado todos los mundos del recorrido.'
    emit('completed', props.worldId)
  } else {
    feedback.value = 'Revisa los elementos marcados e inténtalo de nuevo.'
  }
}
</script>

<template>
  <section
    v-if="WORLD_ACTIVITIES[worldId]"
    class="glass-card bloque actividad-seccion"
    aria-labelledby="actividad-titulo"
  >
    <div class="actividad-header">
      <h2 id="actividad-titulo">Actividad final</h2>
      <span v-if="completed" class="estado-badge">Completada</span>
    </div>

    <p class="actividad-intro">{{ WORLD_ACTIVITIES[worldId].intro }}</p>

    <div
      v-for="act in WORLD_ACTIVITIES[worldId].activities"
      :key="act.id"
      class="actividad-item"
    >
      <h3>{{ act.title }}</h3>
      <p v-if="act.context" class="actividad-contexto">{{ act.context }}</p>

      <!-- Tipo: Relacionar (match) -->
      <div v-if="act.type === 'match'" class="match-lista">
        <label
          v-for="(item, index) in act.items"
          :key="index"
          :class="['match-fila', { invalido: isItemInvalid(act, index) }]"
        >
          <span class="match-prompt">{{ item.prompt }}</span>
          <select v-model="state[act.id][index]" class="campo-select">
            <option value="">Selecciona una opción...</option>
            <option v-for="opt in act.options" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </label>
      </div>

      <!-- Tipo: Completar (fill) -->
      <div v-else-if="act.type === 'fill'" class="fill-bloque">
        <div class="banco-palabras" aria-label="Palabras disponibles">
          <span class="banco-label">Palabras disponibles:</span>
          <span v-for="word in act.bank" :key="word" class="chip">{{ word }}</span>
        </div>

        <div
          v-for="(sentence, sIdx) in act.sentences"
          :key="sIdx"
          class="fill-oracion"
        >
          <p v-if="sentence.context" class="actividad-contexto">{{ sentence.context }}</p>
          <p class="frase-linea">
            <template v-for="(part, pIdx) in sentence.parts" :key="pIdx">
              <span>{{ part }}</span>
              <select
                v-if="pIdx < sentence.answers.length"
                v-model="state[act.id][sIdx][pIdx]"
                :class="['campo-select', 'select-inline', { invalido: isItemInvalid(act, sIdx, pIdx) }]"
                :aria-label="`Espacio ${pIdx + 1}`"
              >
                <option value="">---</option>
                <option v-for="word in act.bank" :key="word" :value="word">{{ word }}</option>
              </select>
            </template>
          </p>
        </div>
      </div>

      <!-- Tipo: Clasificar / Arrastrar (classify) -->
      <div v-else-if="act.type === 'classify'" class="classify-bloque">
        <p class="ayuda-texto">
          Arrastra cada tarjeta a su grupo o haz clic en una tarjeta y luego en su categoría.
        </p>

        <div class="tarjetas-pendientes">
          <button
            v-for="(card, cIdx) in act.cards"
            v-show="!state[act.id][cIdx]"
            :key="cIdx"
            type="button"
            draggable="true"
            :class="[
              'tarjeta-draggable',
              {
                seleccionada: selectedCard?.actId === act.id && selectedCard?.index === cIdx,
                invalido: isItemInvalid(act, cIdx),
              },
            ]"
            @dragstart="onDragStart($event, act.id, cIdx)"
            @click="selectedCard = { actId: act.id, index: cIdx }"
          >
            {{ card.text }}
          </button>
        </div>

        <div class="categorias-grid">
          <div
            v-for="cat in act.categories"
            :key="cat"
            class="categoria-zona"
            @dragover.prevent
            @drop="onDropCard($event, act.id, cat)"
            @click="selectedCard?.actId === act.id && assignCard(act.id, selectedCard.index, cat)"
          >
            <p class="categoria-titulo">{{ cat }}</p>
            <div class="categoria-tarjetas">
              <template v-for="(card, cIdx) in act.cards" :key="cIdx">
                <button
                  v-if="state[act.id][cIdx] === cat"
                  type="button"
                  draggable="true"
                  :class="['tarjeta-ubicada', { invalido: isItemInvalid(act, cIdx) }]"
                  :aria-label="`Quitar tarjeta: ${card.text}`"
                  @dragstart="onDragStart($event, act.id, cIdx)"
                  @click.stop="assignCard(act.id, cIdx, '')"
                >
                  <span>{{ card.text }}</span>
                  <span aria-hidden="true">×</span>
                </button>
              </template>
            </div>
          </div>
        </div>

        <p v-if="act.note" class="actividad-nota">{{ act.note }}</p>
      </div>

      <!-- Tipo: Ordenar (order) -->
      <div v-else-if="act.type === 'order'" class="order-bloque">
        <div
          v-for="(fragment, fIdx) in state[act.id]"
          :key="fragment"
          :class="['order-fila', { invalido: isItemInvalid(act, fIdx) }]"
        >
          <span class="order-num">{{ fIdx + 1 }}.</span>
          <span class="order-texto">{{ fragment }}</span>
          <div class="order-controles">
            <button
              type="button"
              class="order-btn"
              :disabled="fIdx === 0"
              :aria-label="`Subir fragmento ${fIdx + 1}`"
              @click="moveOrderItem(act.id, fIdx, -1)"
            >
              ↑
            </button>
            <button
              type="button"
              class="order-btn"
              :disabled="fIdx === state[act.id].length - 1"
              :aria-label="`Bajar fragmento ${fIdx + 1}`"
              @click="moveOrderItem(act.id, fIdx, 1)"
            >
              ↓
            </button>
          </div>
        </div>
      </div>

      <!-- Tipo: Selección única (choice) -->
      <div v-else-if="act.type === 'choice'" class="choice-bloque">
        <p>{{ act.prompt }}</p>
        <div class="choice-opciones">
          <button
            v-for="opt in act.options"
            :key="opt"
            type="button"
            :class="[
              'choice-btn',
              { activo: state[act.id] === opt, invalido: isItemInvalid(act) && state[act.id] === opt },
            ]"
            @click="state[act.id] = opt"
          >
            {{ opt }}
          </button>
        </div>
      </div>
    </div>

    <div class="actividad-acciones">
      <button type="button" class="btn-comprobar" @click="verifyAnswers">
        Comprobar respuestas
      </button>
      <p
        v-if="feedback"
        :class="['actividad-feedback', isSuccess ? 'exito' : 'error']"
        role="status"
      >
        {{ feedback }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.actividad-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.actividad-header h2 {
  margin-bottom: 0;
}

.estado-badge {
  font-size: 0.85rem;
  font-weight: 700;
  color: #0b0b1e;
  background: #2ec4b6;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
}

.actividad-intro {
  color: var(--text-secondary);
}

.actividad-item {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--glass-border);
}

.actividad-item h3 {
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
}

.actividad-contexto {
  color: var(--text-secondary);
  font-size: 0.96rem;
  margin-bottom: 0.75rem;
}

.match-lista {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.match-fila {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.75rem;
  border-radius: 0.75rem;
  background: rgba(11, 11, 30, 0.4);
  border: 1px solid var(--glass-border);
}

.match-prompt {
  font-weight: 600;
}

.campo-select {
  width: 100%;
  font-family: var(--font-body);
  font-size: 0.96rem;
  color: var(--text-primary);
  background: var(--bg-indigo);
  border: 1px solid var(--glass-border);
  border-radius: 0.5rem;
  padding: 0.5rem 0.65rem;
}

.campo-select:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}

.select-inline {
  width: auto;
  display: inline-block;
  margin: 0.15rem 0.25rem;
  padding: 0.25rem 0.5rem;
}

.banco-palabras {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.85rem;
}

.banco-label {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 600;
}

.chip {
  font-size: 0.88rem;
  font-weight: 700;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: rgba(244, 241, 255, 0.12);
  border: 1px solid var(--glass-border);
}

.frase-linea {
  line-height: 2;
}

.ayuda-texto {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 0.75rem;
}

.tarjetas-pendientes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 1rem;
  min-height: 2.25rem;
}

.tarjeta-draggable {
  font-family: var(--font-body);
  font-size: 0.94rem;
  font-weight: 600;
  text-align: left;
  color: var(--text-primary);
  background: rgba(244, 241, 255, 0.12);
  border: 1px solid var(--glass-border);
  border-radius: 0.65rem;
  padding: 0.5rem 0.85rem;
  cursor: grab;
}

.tarjeta-draggable.seleccionada {
  border-color: #f5c542;
  box-shadow: 0 0 0 2px rgba(245, 197, 66, 0.45);
}

.categorias-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

.categoria-zona {
  padding: 0.85rem;
  border-radius: 0.85rem;
  background: rgba(11, 11, 30, 0.45);
  border: 1px dashed rgba(244, 241, 255, 0.28);
  min-height: 92px;
}

.categoria-titulo {
  font-weight: 700;
  font-size: 0.95rem;
  margin-bottom: 0.6rem;
}

.categoria-tarjetas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tarjeta-ubicada {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 600;
  text-align: left;
  color: var(--text-primary);
  background: rgba(244, 241, 255, 0.16);
  border: 1px solid var(--glass-border);
  border-radius: 0.6rem;
  padding: 0.4rem 0.7rem;
  cursor: pointer;
}

.actividad-nota {
  margin-top: 0.85rem;
  margin-bottom: 0;
  padding: 0.75rem 0.9rem;
  border-radius: 0.65rem;
  background: rgba(46, 196, 182, 0.12);
  border: 1px solid rgba(46, 196, 182, 0.35);
  font-size: 0.94rem;
}

.order-bloque {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.order-fila {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: 0.75rem;
  background: rgba(11, 11, 30, 0.45);
  border: 1px solid var(--glass-border);
}

.order-num {
  font-weight: 700;
  color: var(--text-secondary);
}

.order-texto {
  flex: 1;
}

.order-controles {
  display: flex;
  gap: 0.35rem;
}

.order-btn {
  font-family: var(--font-body);
  font-weight: 700;
  color: var(--text-primary);
  background: rgba(244, 241, 255, 0.12);
  border: 1px solid var(--glass-border);
  border-radius: 0.45rem;
  width: 2rem;
  height: 2rem;
  cursor: pointer;
}

.order-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.choice-opciones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.choice-btn {
  font-family: var(--font-title);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  background: rgba(11, 11, 30, 0.5);
  border: 1px solid var(--glass-border);
  border-radius: 0.65rem;
  padding: 0.55rem 1.2rem;
  cursor: pointer;
}

.choice-btn.activo {
  background: var(--text-primary);
  color: var(--bg-noche);
}

.invalido {
  border-color: #ff6b6b !important;
  box-shadow: 0 0 0 2px rgba(255, 107, 107, 0.35);
}

.actividad-acciones {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
}

.btn-comprobar {
  font-family: var(--font-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--bg-noche);
  background: var(--text-primary);
  border: 0;
  border-radius: 999px;
  padding: 0.7rem 1.5rem;
  cursor: pointer;
}

.btn-comprobar:focus-visible {
  outline: 3px solid var(--mundo-1);
  outline-offset: 3px;
}

.actividad-feedback {
  margin: 0;
  font-weight: 700;
}

.actividad-feedback.exito {
  color: #7ae7dc;
}

.actividad-feedback.error {
  color: #ff9aa2;
}

@media (min-width: 768px) {
  .categorias-grid {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
}
</style>
