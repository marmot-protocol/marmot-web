import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { catalogMapData, connectionDistances } from '../docs/.vuepress/utils/catalog-map-data.mjs'

const relationships = JSON.parse(readFileSync(new URL('../docs/.vuepress/data/catalog-map-relationships.json', import.meta.url)))
const entry = (href, category, name = 'Shared project name') => ({ href, name, category, labels: [] })

test('map includes all catalog entries and drops relationships to missing projects', () => {
  const [from, to] = relationships[0]
  const catalog = [
    entry(`${from.toUpperCase()}/`, 'SDKs and libraries'),
    entry(to, 'Tools and services'),
    entry('https://example.com/new', 'New category'),
  ]
  const data = catalogMapData(catalog, relationships)
  assert.equal(data.projects.length, catalog.length)
  assert.equal(data.byId.size, catalog.length)
  assert.equal(data.edges.length, 1)
  assert.deepEqual(data.categories.find(group => group.category === 'Other projects').projects, [data.projects[2]])
  assert.equal(catalogMapData(catalog.slice(1), relationships).edges.length, 0)
})

test('map relationships reference immutable sources and unique pairs', () => {
  const pairs = new Set()
  for (const [from, to, type, evidence] of relationships) {
    assert.ok(type)
    assert.notEqual(from, to)
    assert.match(evidence, /^https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/[0-9a-f]{40}\/.+/)
    const pair = [from, to].sort().join(' ')
    assert.ok(!pairs.has(pair), pair)
    pairs.add(pair)
  }
})

test('map highlights direct and second-step neighbors in either direction', () => {
  const edges = [
    { from: 'a', to: 'b' },
    { from: 'c', to: 'a' },
    { from: 'b', to: 'c' },
    { from: 'd', to: 'b' },
    { from: 'c', to: 'd' },
    { from: 'd', to: 'e' },
  ]
  assert.deepEqual([...connectionDistances(edges, 'a')], [['a', 0], ['b', 1], ['c', 1], ['d', 2]])
  assert.deepEqual([...connectionDistances(edges, 'isolated')], [['isolated', 0]])
})
