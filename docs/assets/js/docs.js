const baseUrl = document.querySelector('link[rel="stylesheet"]')?.href
  .replace(/\/assets\/css\/docs\.css(?:\?.*)?$/, '') ?? ''

const pages = [
  ['Documentation home', 'Choose a path through Foundry Billing.', '/'],
  ['Architecture', 'Components, data flow, schema, authentication, and sync pipeline.', '/architecture/'],
  ['PTU calculator', 'TPM inputs, sizing rules, pricing profiles, and recommendations.', '/ptu-calculator/'],
  ['Development guide', 'Local setup, Aspire workflow, tests, migrations, and project structure.', '/development/'],
  ['Configuration', 'Application settings, environment variables, secrets, and topology.', '/configuration/'],
  ['API reference', 'Authentication, billing, inventory, analytics, sync, and health endpoints.', '/api-reference/'],
  ['Deployment guide', 'Provisioning, Entra setup, updates, monitoring, and troubleshooting.', '/deployment/'],
]

const sidebar = document.querySelector('[data-sidebar]')
const menuButton = document.querySelector('[data-menu-toggle]')
const scrim = document.querySelector('[data-sidebar-scrim]')

function setMenu(open) {
  if (!sidebar || !menuButton) return
  sidebar.classList.toggle('is-open', open)
  document.body.classList.toggle('is-menu-open', open)
  menuButton.setAttribute('aria-expanded', String(open))
}

menuButton?.addEventListener('click', () => setMenu(!sidebar?.classList.contains('is-open')))
scrim?.addEventListener('click', () => setMenu(false))
sidebar?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)))

const outline = document.querySelector('[data-outline]')
const headings = [...document.querySelectorAll('.article h2, .article h3')]

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

headings.forEach((heading, index) => {
  if (!heading.id) heading.id = slugify(heading.textContent) || `section-${index + 1}`

  const anchor = document.createElement('a')
  anchor.className = 'heading-anchor'
  anchor.href = `#${heading.id}`
  anchor.setAttribute('aria-label', `Link to ${heading.textContent}`)
  anchor.textContent = '#'
  heading.prepend(anchor)

  if (outline) {
    const link = document.createElement('a')
    link.href = `#${heading.id}`
    link.dataset.level = heading.tagName.slice(1)
    link.textContent = heading.textContent.replace(/^#/, '').trim()
    outline.append(link)
  }
})

if (outline && headings.length === 0) {
  outline.closest('.page-outline')?.remove()
}

if ('IntersectionObserver' in window && outline) {
  const outlineLinks = [...outline.querySelectorAll('a')]
  const observer = new IntersectionObserver(
    (entries) => {
      const current = entries.find((entry) => entry.isIntersecting)
      if (!current) return
      outlineLinks.forEach((link) => link.classList.toggle('is-current', link.hash === `#${current.target.id}`))
    },
    { rootMargin: '-20% 0px -70%' },
  )
  headings.forEach((heading) => observer.observe(heading))
}

document.querySelectorAll('.article pre').forEach((pre) => {
  const button = document.createElement('button')
  button.className = 'copy-button'
  button.type = 'button'
  button.textContent = 'Copy'
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(pre.querySelector('code')?.textContent ?? pre.textContent)
    button.textContent = 'Copied'
    window.setTimeout(() => {
      button.textContent = 'Copy'
    }, 1600)
  })
  pre.append(button)
})

const dialog = document.querySelector('[data-search-dialog]')
const searchInput = document.querySelector('[data-search-input]')
const searchResults = document.querySelector('[data-search-results]')

function renderResults(query = '') {
  if (!searchResults) return
  const normalized = query.trim().toLowerCase()
  const matches = pages.filter(([title, description]) =>
    `${title} ${description}`.toLowerCase().includes(normalized),
  )

  searchResults.replaceChildren(
    ...matches.map(([title, description, path]) => {
      const link = document.createElement('a')
      link.className = 'search-result'
      link.href = `${baseUrl}${path}`
      link.innerHTML = `<strong>${title}</strong><span>${description}</span>`
      return link
    }),
  )

  if (matches.length === 0) {
    const empty = document.createElement('p')
    empty.className = 'search-empty'
    empty.textContent = 'No matching documentation pages.'
    searchResults.append(empty)
  }
}

function openSearch() {
  if (!dialog) return
  renderResults()
  dialog.showModal()
  window.setTimeout(() => searchInput?.focus(), 0)
}

document.querySelector('[data-search-open]')?.addEventListener('click', openSearch)
searchInput?.addEventListener('input', (event) => renderResults(event.target.value))
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close()
})

document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    openSearch()
  }
})
