<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter, withBase } from 'vuepress/client'
import snapshot from '../data/catalog.json'
import relationships from '../data/catalog-map-relationships.json'
import { catalogMapData, connectionDistances } from '../utils/catalog-map-data.mjs'
import { createCatalogDrawing } from '../utils/catalog-map-drawing.mjs'

const data = catalogMapData(snapshot.catalog, relationships)
const { projects, edges, byId, categories } = data
const categoryList = [categories[0], categories[2], categories[3], categories[1], categories[4]]
const route = useRoute()
const router = useRouter()
const canvas = ref()
const mascot = ref()
const search = ref()
const searchBox = ref()
const resultList = ref()
const jump = ref()
const heading = ref()
const active = ref('')
const hovered = ref('')
const categoryHover = ref('')
const query = ref('')
const searchOpen = ref(false)
const selected = computed(() => byId.get(active.value))
const preview = computed(() => byId.get(hovered.value))
const previewDistances = computed(() => connectionDistances(edges, hovered.value))
const previewDirect = computed(() => [...previewDistances.value.values()].filter(step => step === 1).length)
const direct = computed(() => edges.filter(edge => edge.from === active.value || edge.to === active.value))
const indirect = computed(() => {
  const distances = connectionDistances(edges, active.value)
  return projects.filter(project => distances.get(project.id) === 2)
})
const results = computed(() => {
  const term = query.value.toLowerCase().trim()
  if (!term) return []
  return projects.filter(project => `${project.name} ${project.category}`.toLowerCase().includes(term))
    .sort((a, b) => Number(b.name.toLowerCase() === term) - Number(a.name.toLowerCase() === term))
})
const expanded = computed(() => searchOpen.value && Boolean(query.value.trim()))
const canvasLabel = `${projects.length} Awesome Marmot catalog entries grouped by category, with ${edges.length} source-backed links. Use the project search to explore any entry.`

function selectionDescription(project) {
  return [project.category, ...project.labels.map(label => /^v[12]$/.test(label) ? `Marmot ${label}` : label)].join(' · ')
}

async function select(id, focus = 'heading') {
  searchOpen.value = false
  query.value = ''
  hovered.value = ''
  const nextQuery = { ...route.query }
  if (id) nextQuery.project = id
  else delete nextQuery.project
  await router.push({ path: '/awesome/map/', query: nextQuery })
  await nextTick()
  if (id) (focus === 'jump' ? jump.value : heading.value)?.focus({ preventScroll: true })
  else search.value?.focus({ preventScroll: true })
}

function browse(category) {
  query.value = category
  searchOpen.value = true
  search.value.focus()
}

function searchKeys(event) {
  if (!expanded.value) return
  const buttons = Array.from(resultList.value.querySelectorAll('button'))
  if (event.key === 'Escape') {
    search.value.focus()
    searchOpen.value = false
    return
  }
  if (event.target === search.value && event.key === 'Enter' && buttons.length) {
    event.preventDefault()
    buttons[0].click()
    return
  }
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
  const index = buttons.indexOf(event.target)
  if (event.key === 'ArrowUp' && index < 0) return
  event.preventDefault()
  const next = index + (event.key === 'ArrowDown' ? 1 : -1)
  if (next < 0) search.value.focus()
  else buttons[next]?.focus()
}

let drawing
let stopRoute
function hover(event) {
  if (event.pointerType === 'mouse') hovered.value = drawing?.hit(event) || ''
}
function pin(event) {
  const id = drawing?.hit(event)
  if (id) select(id, 'jump')
}
function closeSearch(event) {
  if (!searchBox.value?.contains(event.target)) searchOpen.value = false
}
function clearPreview(event) {
  if (event.key === 'Escape') hovered.value = ''
}

watch([active, hovered, categoryHover], values => drawing?.update(...values))
onMounted(() => {
  drawing = createCatalogDrawing(canvas.value, mascot.value, data)
  stopRoute = watch(() => route.query.project, value => {
    active.value = typeof value === 'string' && byId.has(value) ? value : ''
    hovered.value = ''
  }, { immediate: true })
  document.addEventListener('pointerdown', closeSearch)
  document.addEventListener('keydown', clearPreview)
})
onBeforeUnmount(() => {
  stopRoute?.()
  drawing?.destroy()
  document.removeEventListener('pointerdown', closeSearch)
  document.removeEventListener('keydown', clearPreview)
})
</script>

<template>
  <div class="map-overview">
    <div class="map-layout">
      <div class="rail">
        <h1>Awesome <span>Marmot</span></h1>
        <div class="toolbar">
          <nav class="views" aria-label="Awesome Marmot views">
            <RouterLink to="/awesome/">Directory</RouterLink>
            <RouterLink to="/awesome/map/" aria-current="page">Ecosystem map</RouterLink>
          </nav>
          <div ref="searchBox" class="search" role="search" @keydown="searchKeys"
            @focusout="event => { if (!searchBox.contains(event.relatedTarget)) searchOpen = false }">
            <label class="visually-hidden" for="map-search">Find a project</label>
            <span class="search-icon" aria-hidden="true"></span>
            <input id="map-search" ref="search" v-model="query" type="search" placeholder="Find a project…"
              autocomplete="off" aria-controls="map-results" @focus="searchOpen = true" @input="searchOpen = true">
            <ul v-show="expanded" id="map-results" ref="resultList" class="results">
              <li v-if="!results.length">No projects match your search.</li>
              <li v-for="project in results" :key="project.id">
                <button type="button" @click="select(project.id, 'jump')">
                  {{ project.name }} <small>{{ project.category }}</small>
                </button>
              </li>
            </ul>
            <p class="visually-hidden" role="status">{{ expanded ? `${results.length} matching projects` : '' }}</p>
          </div>
        </div>

        <div v-show="!selected" class="index">
          <ul class="category" aria-label="Browse by category">
            <li v-for="group in categoryList" :key="group.category" v-show="group.projects.length">
              <button type="button"
                :style="{ '--tone': group.color, '--share': `${group.projects.length / Math.max(1, projects.length) * 100}%` }"
                @click="browse(group.category)" @pointerenter="event => { if (event.pointerType === 'mouse') categoryHover = group.category }"
                @pointerleave="categoryHover = ''">
                <strong class="category-full">{{ group.label }}</strong>
                <strong v-if="group.short" class="category-short">{{ group.short }}</strong>
                <span>{{ group.projects.length }}</span>
              </button>
            </li>
          </ul>
          <ul id="map-legend" class="legend">
            <li>
              <svg aria-hidden="true" viewBox="0 0 32 16"><circle cx="16" cy="8" r="4" fill="currentColor"/></svg>
              <span>One <a :href="snapshot.catalogSource">project</a> per dot</span>
            </li>
            <li>
              <svg aria-hidden="true" viewBox="0 0 32 16" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M5 10Q16 -3 27 10"/><circle cx="5" cy="10" r="3" fill="var(--paper)"/><circle cx="27" cy="10" r="3" fill="var(--paper)"/>
              </svg>
              <span>{{ edges.length }} source-backed links</span>
            </li>
          </ul>
          <p class="map-hint">Hover to trace connections. Click to pin.</p>
        </div>

        <template v-if="selected">
          <a ref="jump" class="selection-jump" href="#map-selection" @click.prevent="heading.focus()">{{ selected.name }} details ↓</a>
          <div id="map-selection" class="selection" role="region" aria-label="Selected project">
            <div class="selection-head">
              <h2 ref="heading" tabindex="-1">{{ selected.name }}</h2>
              <p>{{ selectionDescription(selected) }}</p>
              <a :href="selected.href">Project ↗</a>
              <button type="button" @click="select('')">Clear selection</button>
            </div>
            <template v-if="direct.length">
              <p class="connection-summary">{{ direct.length }} direct {{ direct.length === 1 ? 'connection' : 'connections' }}</p>
              <ul class="relations">
                <li v-for="edge in direct" :key="`${edge.from} ${edge.to}`">
                  <span v-if="edge.from === active" aria-hidden="true">→</span>
                  <button type="button" @click="select(edge.from === active ? edge.to : edge.from)">
                    {{ byId.get(edge.from === active ? edge.to : edge.from).name }}
                  </button>
                  <span>{{ edge.from === active ? edge.type : `→ ${selected.name} · ${edge.type}` }}</span>
                  <a :href="edge.source" :aria-label="`Source for ${byId.get(edge.from).name} and ${byId.get(edge.to).name}`">Source ↗</a>
                </li>
              </ul>
              <details v-if="indirect.length" :key="active" class="second-step">
                <summary>{{ indirect.length }} {{ indirect.length === 1 ? 'project' : 'projects' }} two steps away</summary>
                <ul class="relations">
                  <li v-for="project in indirect" :key="project.id">
                    <button type="button" @click="select(project.id)">{{ project.name }}</button>
                  </li>
                </ul>
              </details>
            </template>
            <p v-else class="relation-empty">Only the catalog category is shown for this entry.</p>
          </div>
        </template>
      </div>

      <div class="map-plot">
        <canvas ref="canvas" role="img" :aria-label="canvasLabel" :class="{ 'has-preview': preview }"
          @pointermove="hover" @pointerleave="hovered = ''" @click="pin">
          {{ canvasLabel }}
        </canvas>
        <div v-if="preview" class="tooltip" aria-hidden="true"
          :style="{ '--tone': categories.find(group => group.category === preview.category).color }">
          <strong>{{ preview.name }}</strong>
          <small>{{ previewDirect ? `${previewDirect} direct · ${previewDistances.size - previewDirect - 1} two steps away` : 'No documented connections' }}</small>
        </div>
        <img ref="mascot" hidden :src="withBase('/images/marmot.svg')" alt="">
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="../styles/catalog-map.scss"></style>
