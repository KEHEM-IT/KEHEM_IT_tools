<script setup lang="ts">
import { computed, ref } from 'vue'
import { COVERED_COUNT, isCovered } from '@/config/mekholi/coverage'

interface Preset {
  id: string
  label: string
  text: string
}

const presets: Preset[] = [
  { id: 'name', label: 'Name', text: 'মেখলি' },
  { id: 'repertoire', label: 'Repertoire', text: 'অ আ ক খ র ৱ ৰ ক্ষ জ্ঞ' },
  { id: 'digits', label: 'Digits', text: '০ ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯' },
  { id: 'latin', label: 'Latin', text: 'The quick brown fox jumps over the lazy dog. 0123456789' },
]

const weights = [
  { value: 100, label: 'Thin' },
  { value: 200, label: 'Extra Light' },
  { value: 300, label: 'Light' },
  { value: 400, label: 'Regular' },
  { value: 500, label: 'Medium' },
  { value: 600, label: 'Semi Bold' },
  { value: 700, label: 'Bold' },
  { value: 800, label: 'Extra Bold' },
  { value: 900, label: 'Black' },
]

const text = ref(presets[0].text)
const activePreset = ref('name')
const weight = ref(400)
const italic = ref(false)
const size = ref(32)
const lineHeight = ref(1.75)
const tracking = ref(0)
const align = ref<'left' | 'center' | 'right'>('left')
const dark = ref(false)
const copied = ref(false)

const WHITESPACE = /\s/
const JOINERS = new Set([0x200c, 0x200d])

/** Characters in the text that the font does not map directly. */
const unmapped = computed(() => {
  const seen = new Map<number, string>()
  for (const ch of text.value) {
    const cp = ch.codePointAt(0) ?? 0
    if (WHITESPACE.test(ch) || JOINERS.has(cp) || isCovered(cp)) continue
    if (!seen.has(cp)) seen.set(cp, ch)
  }
  return [...seen.entries()].map(([cp, ch]) => ({
    ch,
    hex: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
  }))
})

const previewStyle = computed(() => ({
  fontWeight: weight.value,
  fontStyle: italic.value ? 'italic' : 'normal',
  fontSize: `${size.value}px`,
  lineHeight: lineHeight.value,
  letterSpacing: `${tracking.value}em`,
  textAlign: align.value,
}))

function applyPreset(preset: Preset) {
  activePreset.value = preset.id
  text.value = preset.text
}

async function copyCss() {
  const css = [
    '.sample {',
    "  font-family: 'Mekholi', serif;",
    `  font-weight: ${weight.value};`,
    `  font-style: ${italic.value ? 'italic' : 'normal'};`,
    `  font-size: ${size.value}px;`,
    `  line-height: ${lineHeight.value};`,
    `  letter-spacing: ${tracking.value}em;`,
    `  text-align: ${align.value};`,
    '}',
  ].join('\n')
  if (!navigator.clipboard?.writeText) return
  try {
    await navigator.clipboard.writeText(css)
    copied.value = true
    window.setTimeout(() => (copied.value = false), 1600)
  } catch {
    /* Clipboard blocked: nothing to show. */
  }
}
</script>

<template>
  <div class="mk-tester" data-ke-island>
    <div class="mk-presets" role="group" aria-label="Sample text">
      <button
        v-for="preset in presets"
        :key="preset.id"
        type="button"
        class="ke-btn ke-btn-sm mk-preset"
        :aria-pressed="activePreset === preset.id"
        @click="applyPreset(preset)"
      >
        {{ preset.label }}
      </button>
    </div>

    <label class="mk-field">
      Your text
      <textarea v-model="text" class="mk-input" lang="bpy" spellcheck="false"></textarea>
    </label>

    <div
      class="mk-specimen-card mk-specimen"
      :class="{ 'is-dark': dark }"
      lang="bpy"
      :style="previewStyle"
      aria-live="polite"
    >
      {{ text || ' ' }}
    </div>

    <div class="mk-tester-grid">
      <label class="mk-field">
        Weight
        <select v-model.number="weight">
          <option v-for="w in weights" :key="w.value" :value="w.value">
            {{ w.label }} · {{ w.value }}
          </option>
        </select>
      </label>

      <label class="mk-field">
        Size: {{ size }}px
        <input v-model.number="size" type="range" min="16" max="72" step="1" />
      </label>

      <label class="mk-field">
        Line height: {{ lineHeight.toFixed(2) }}
        <input v-model.number="lineHeight" type="range" min="1.2" max="2.2" step="0.05" />
      </label>

      <label class="mk-field">
        Tracking: {{ tracking.toFixed(3) }}em
        <input v-model.number="tracking" type="range" min="-0.02" max="0.1" step="0.005" />
      </label>

      <label class="mk-field">
        Alignment
        <select v-model="align">
          <option value="left">Left</option>
          <option value="center">Centre</option>
          <option value="right">Right</option>
        </select>
      </label>
    </div>

    <div class="mk-presets">
      <label class="mk-check">
        <input v-model="italic" type="checkbox" />
        Italic (mechanical slant)
      </label>
      <label class="mk-check">
        <input v-model="dark" type="checkbox" />
        Code-block surface
      </label>
      <button type="button" class="ke-btn ke-btn-sm" @click="copyCss">
        <i class="fa-regular fa-copy" aria-hidden="true"></i>
        {{ copied ? 'Copied' : 'Copy CSS' }}
      </button>
    </div>

    <div class="mk-coverage">
      <p v-if="unmapped.length === 0" class="mk-status-ok">
        <i class="fa-solid fa-circle-check" aria-hidden="true"></i>
        Every character in this text is mapped ({{ COVERED_COUNT }} code points).
      </p>
      <template v-else>
        <p class="mk-status-warn">
          <i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i>
          {{ unmapped.length }} character{{ unmapped.length === 1 ? '' : 's' }} not mapped by the
          font. They may show a box or fall back to another font:
        </p>
        <ul class="mk-coverage-list">
          <li v-for="item in unmapped" :key="item.hex">{{ item.ch }} {{ item.hex }}</li>
        </ul>
      </template>
    </div>
  </div>
</template>
