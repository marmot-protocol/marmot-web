const categoryStyles = [
  ['Apps', 'Apps', '#76e3ca'],
  ['Tools and services', 'Tools & services', '#efb967'],
  ['SDKs and libraries', 'SDKs & libraries', '#c4affb'],
  ['Agents and automation', 'Agents & automation', '#ff9574', 'Agents'],
  ['Other projects', 'Other projects', '#84baff'],
]

function projectId(href) {
  return href.replace(/\/$/, '').toLowerCase()
}

export function catalogMapData(catalog, relationships) {
  const categories = categoryStyles.map(([category, label, color, short]) =>
    ({ category, label, color, short, projects: [] }),
  )
  const groups = new Map(categories.map(group => [group.category, group]))
  const projects = catalog.map(project => {
    const group = groups.get(project.category) || groups.get('Other projects')
    const entry = {
      id: projectId(project.href),
      name: project.name,
      href: project.href,
      category: group.category,
      labels: project.labels,
    }
    group.projects.push(entry)
    return entry
  })
  const byId = new Map(projects.map(project => [project.id, project]))
  const edges = relationships.map(([from, to, type, source]) =>
    ({ from: projectId(from), to: projectId(to), type, source }),
  ).filter(({ from, to }) => byId.has(from) && byId.has(to))
  return { categories, projects, byId, edges }
}

export function connectionDistances(edges, id) {
  const distances = new Map()
  if (!id) return distances
  distances.set(id, 0)
  for (const step of [1, 2]) {
    for (const { from, to } of edges) {
      if (distances.get(from) === step - 1 && !distances.has(to)) distances.set(to, step)
      if (distances.get(to) === step - 1 && !distances.has(from)) distances.set(from, step)
    }
  }
  return distances
}
