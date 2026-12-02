<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import SelectField from './SelectField.vue'
import { compareProjects, developerCategories, isTeamProject } from '../data/catalog-order.mjs'
import content from '../data/catalog.json'

const props = defineProps<{ audience: 'apps' | 'developers' | 'all' }>()
const copy = {
  apps: { noun: 'apps', placeholder: 'Find an app…' },
  developers: { noun: 'developer projects', placeholder: 'Find an SDK or tool…' },
  all: { noun: 'projects', placeholder: 'Find a project…' },
}[props.audience]
const showCategory = props.audience !== 'apps'
const showGeneration = props.audience !== 'developers'
const sourceCommit = content.catalogSource.match(/\/blob\/([0-9a-f]{7})/)?.[1]
const query = ref('')
const category = ref('All')
const activity = ref('All')
const generation = ref('All')
const maintainer = ref('All')
const filtersOpen = ref(false)
const filtersId = useId()
const activeFilters = computed(() => [maintainer.value, activity.value, generation.value, category.value].filter(value => value !== 'All').length)
const entries = computed(() => props.audience === 'all' ? content.catalog
  : content.catalog.filter(item => props.audience === 'apps' ? item.category === 'Apps' : developerCategories.includes(item.category)))
const categories = computed(() => [...new Set(entries.value.map(item => item.category))])
const filtered = computed(() => entries.value.filter(item =>
  (maintainer.value === 'All' || isTeamProject(item.href) === (maintainer.value === 'IPF')) &&
  (category.value === 'All' || item.category === category.value) &&
  (activity.value === 'All' || item.labels[1] === activity.value) &&
  (generation.value === 'All' || item.labels[0] === generation.value) &&
  `${item.name} ${item.description} ${item.labels.join(' ')}`.toLowerCase().includes(query.value.trim().toLowerCase()),
).sort(compareProjects))
function clearFilters() { category.value = 'All'; activity.value = 'All'; generation.value = 'All'; maintainer.value = 'All' }
function reset() { query.value = ''; clearFilters() }
</script>

<template>
  <div class="mm-catalog">
    <div class="mm-directory-controls mm-catalog-controls">
      <div class="mm-catalog-search">
      <label class="mm-search-field"><span>Search {{ copy.noun }}</span>
        <input v-model="query" type="search" :placeholder="copy.placeholder" />
      </label>
      <button class="mm-filter-toggle" type="button" :aria-expanded="filtersOpen" :aria-controls="filtersId"
        :aria-label="`Filters${activeFilters ? `, ${activeFilters} active` : ''}`" @click="filtersOpen = !filtersOpen">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M4 7h16M4 17h16" /><path d="M9 4v6M15 14v6" stroke-width="3" /></svg>
        <span v-if="activeFilters" class="mm-filter-count" aria-hidden="true">{{ activeFilters }}</span>
      </button>
      </div>
      <div :id="filtersId" class="mm-catalog-filters" :class="{ 'is-open': filtersOpen }">
      <div class="mm-filter-panel-heading">
        <strong>Filters</strong>
        <button type="button" :disabled="!activeFilters" @click="clearFilters">Clear filters</button>
      </div>
      <SelectField v-model="maintainer" label="Maintainer"
        :options="[{ value: 'All', label: 'All projects' }, { value: 'IPF', label: 'IPF team' }, { value: 'Community', label: 'Community' }]" />
      <SelectField v-if="showCategory" v-model="category" label="Category"
        :options="[{ value: 'All', label: 'All' }, ...categories.map(value => ({ value, label: value }))]" />
      <div v-if="showGeneration" class="mm-protocol-filter">
      <SelectField v-model="generation" label="Protocol"
        :options="[{ value: 'All', label: 'All versions' }, { value: 'v2', label: 'Marmot v2' }, { value: 'v1', label: 'Marmot v1' }, { value: 'unknown', label: 'Unconfirmed' }]" />
      <p class="mm-caption">Marmot v1 and v2 are not interchangeable.</p>
      </div>
      <SelectField v-model="activity" label="Activity"
        :options="[{ value: 'All', label: 'All projects' }, { value: 'active', label: 'Recently updated' }, { value: 'inactive', label: 'No recent commits' }, { value: 'archived', label: 'Archived' }, { value: 'unverified', label: 'Unverified' }]" />
      </div>
    </div>
    <p class="mm-caption" role="status">{{ filtered.length }} of {{ entries.length }} {{ copy.noun }}</p>
    <div class="mm-catalog-list">
      <article v-for="item in filtered" :key="item.href" class="mm-implementation">
        <div>
          <component :is="audience === 'developers' ? 'h3' : 'h2'"><a :href="item.href">{{ item.name }}</a></component>
          <p v-if="showCategory" class="mm-caption">{{ item.category }}</p>
          <div class="mm-project-labels"><span v-if="isTeamProject(item.href)" class="mm-team-label">IPF team</span><span v-for="label in item.labels" :key="label" :data-label="label">{{ label }}</span></div>
        </div>
        <!-- Generated by the sync script with raw HTML disabled and validated URLs. -->
        <p class="mm-project-description" v-html="item.descriptionHtml" />
      </article>
    </div>
    <div v-if="!filtered.length" class="mm-panel">
      <p>No projects match these filters.</p>
      <button class="mm-text-button" type="button" @click="reset">Clear filters</button>
    </div>
    <div class="mm-catalog-actions">
      <p v-if="audience === 'all'" class="mm-caption">Synced from <a :href="content.catalogSource">awesome-marmot<template v-if="sourceCommit"> at {{ sourceCommit }}</template></a></p>
      <a class="mm-button mm-button-secondary no-external-link-icon" href="https://github.com/marmot-protocol/awesome-marmot">
        Suggest a project <span class="mm-button-external-icon" aria-hidden="true"></span>
      </a>
    </div>
  </div>
</template>
