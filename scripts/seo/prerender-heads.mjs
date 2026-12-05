#!/usr/bin/env node
/**
 * Post-build step: writes dist/<route>/index.html for every real route in vercel.json, each a
 * copy of dist/index.html whose <head> carries that route's own canonical, og:url and, where
 * src/data/seoConfig.js has an entry, its title, meta description and og/twitter title+description.
 *
 * Why: dist/index.html is the homepage shell (canonical = homepage, Madurai homepage title).
 * Without this step every route's raw HTML told crawlers "canonical = homepage" until JavaScript
 * replaced it. Vercel serves a matching static file before applying rewrites, so these files win;
 * the vercel.json rewrites stay as a fallback to the shell.
 *
 * Runs at the end of `vite build` (plugin in vite.config.js). Fails the build if a route can't be written.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { ssrBodies } from './ssr-bodies.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const DIST = join(ROOT, 'dist')
const HOST = 'https://www.staticsavvymedia.com'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/* #root for a server-rendered route: the full app markup (hydrated) or, failing that, the page body. */
const rootHtml = (r, route) => r.app
  ? `<div id="root" data-ssr="${esc(route.endsWith('/') ? route : `${route}/`)}"${r.pages?.length ? ` data-page="${esc(r.pages.join(','))}"` : ''}>${r.app}</div>`
  : `<div id="root">${r.html}</div>`

/* Vite build manifest (vite.config.js build.manifest): page module id -> chunk + its static imports,
 * so each prerendered route preloads its own page chunk in parallel with the main bundle. */
const MANIFEST_PATH = join(DIST, '.vite', 'manifest.json')
const manifest = existsSync(MANIFEST_PATH) ? JSON.parse(readFileSync(MANIFEST_PATH, 'utf8')) : {}
function chunkPreloads(ids = []) {
  const files = new Set()
  const visit = (key) => {
    const m = manifest[key]
    if (!m || m.isEntry) return
    if (files.has(m.file)) return
    files.add(m.file)
    for (const k of m.imports || []) visit(k)
  }
  for (const id of ids) visit(id)
  return [...files].filter((f) => f.endsWith('.js')).map((f) => `  <link rel="modulepreload" crossorigin href="/${f}">\n`).join('')
}

function setTag(html, re, replacement, label, route) {
  if (!re.test(html)) throw new Error(`prerender-heads: ${label} tag not found in dist/index.html (route ${route})`)
  return html.replace(re, replacement)
}

const vite = await createServer({
  root: ROOT,
  configFile: false,
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})
let getSeoForPath, prerenderBodies, renderBodyHtml
try {
  ;({ getSeoForPath } = await vite.ssrLoadModule('/src/data/seoConfig.js'))
  ;({ prerenderBodies, renderBodyHtml } = await vite.ssrLoadModule('/src/data/prerenderBodies.js'))
} finally {
  await vite.close()
}

/* SSR bodies are an enhancement: if the render fails, ship the plain shells (as before) instead of
 * failing the deploy, and leave the reason in an HTML comment on the affected routes. */
let ssr = new Map(), ssrError = ''
try {
  ssr = await ssrBodies(ROOT, readdirSync(join(DIST, 'assets')))
} catch (e) {
  ssrError = String(e?.stack || e).split('\n').slice(0, 4).join(' | ').replace(/--/g, '- -').slice(0, 600)
  console.warn(`prerender-heads: SSR bodies skipped: ${ssrError}`)
}

/* Sanity blog posts (public CDN, read-only): same title/description rules as BlogPost.jsx.
 * If the fetch fails the post shells still get the right canonical, just the default title. */
const SANITY_PROJECT = process.env.VITE_SANITY_PROJECT_ID || 'o6wiaocb'
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production'
const posts = new Map()
try {
  const q = '*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]{"slug": slug.current, title, seoTitle, description, seoDescription}'
  const res = await fetch(
    `https://${SANITY_PROJECT}.apicdn.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?query=${encodeURIComponent(q)}`,
    { signal: AbortSignal.timeout(15000) },
  )
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  for (const p of (await res.json()).result || []) {
    if (!p.slug || !p.title) continue
    const slug = String(p.slug).trim().replace(/^\/+|\/+$/g, '')
    posts.set(`/blog/${slug}/`, {
      title: p.seoTitle || `${p.title} | Static Savvy Media Blog`,
      description: p.seoDescription || p.description || '',
    })
  }
} catch (err) {
  console.warn(`prerender-heads: Sanity fetch failed (${err.message}); blog post shells keep the default title`)
}

const shell = readFileSync(join(DIST, 'index.html'), 'utf8')
const vercel = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'))
const routes = vercel.rewrites.filter((r) => r.destination === '/index.html').map((r) => r.source)

let withMeta = 0
let withBody = 0
/* The unlisted /p/ price pages hydrate only after their lazy CountryPricing chunk (which holds the
 * prices) has loaded (main.jsx). Modulepreload it on those routes only, so it downloads in parallel
 * with the main bundle instead of after it. Public pages never reference the chunk. */
const pricingChunks = readdirSync(join(DIST, 'assets')).filter((f) => /^CountryPricing-[\w-]+\.js$/.test(f))
if (pricingChunks.length !== 1) throw new Error(`prerender-heads: expected 1 CountryPricing-*.js chunk, found ${pricingChunks.length}`)
const PRICING_PRELOAD = `  <link rel="modulepreload" crossorigin href="/assets/${pricingChunks[0]}">\n  </head>`
/* Same for the private portfolio page (/p/portfolio-*), which has its own lazy Portfolio chunk. */
const portfolioChunks = readdirSync(join(DIST, 'assets')).filter((f) => /^Portfolio-[\w-]+\.js$/.test(f))
if (portfolioChunks.length !== 1) throw new Error(`prerender-heads: expected 1 Portfolio-*.js chunk, found ${portfolioChunks.length}`)
const PORTFOLIO_PRELOAD = `  <link rel="modulepreload" crossorigin href="/assets/${portfolioChunks[0]}">\n  </head>`

for (const route of routes) {
  if (!route.startsWith('/') || !route.endsWith('/') || route.includes(':') || route.includes('(')) {
    throw new Error(`prerender-heads: unexpected rewrite source ${route}`)
  }
  const url = `${HOST}${route}`
  let html = shell
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical', route)
  if (/<meta property="og:url"[^>]*>/.test(html)) {
    html = html.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
  } else {
    html = html.replace('<meta property="og:type"', `<meta property="og:url" content="${url}" />\n    <meta property="og:type"`)
  }
  const entry = getSeoForPath(route)
  const seo = entry ? { ...entry, ...(entry.seo || {}) } : posts.get(route) || null
  if (seo && seo.title) {
    withMeta++
    const title = esc(seo.title)
    const desc = seo.description ? esc(seo.description) : null
    html = setTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`, 'title', route)
    html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(seo.ogTitle || seo.title)}" />`)
    if (desc) {
      html = setTag(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`, 'description', route)
      html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(seo.ogDescription || seo.description)}" />`)
    }
    if (seo.robots && !/^index/i.test(seo.robots)) {
      html = html.replace('</head>', `  <meta name="robots" content="${esc(seo.robots)}" />\n  </head>`)
    }
    if (seo.ogImage) {
      const img = esc(seo.ogImage.replace(/^https?:\/\/[^/]+/, HOST))
      html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${img}" />`)
      html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${img}" />`)
    }
  }
  /* Crawlable body + JSON-LD for key routes (src/data/prerenderBodies.js). Where the full app was
   * server-rendered, #root ships that markup with data-ssr="<route>" and main.jsx hydrates it in place
   * (no flash/shift); otherwise createRoot() replaces it. setSeo() overwrites the script with the same id. */
  const body = prerenderBodies[route]
  if (body) {
    withBody++
    html = setTag(html, /<div id="root"><\/div>/, `<div id="root">${renderBodyHtml(body)}</div>`, 'root', route)
    const ld = JSON.stringify(body.schema).replace(/</g, '\\u003c')
    html = html.replace('</head>', `  <script type="application/ld+json" id="json-ld-schema">${ld}</script>\n  </head>`)
  }
  const ssrBody = !body && ssr.get(route.endsWith('/') ? route : `${route}/`)
  if (ssrBody) {
    withBody++
    html = setTag(html, /<div id="root"><\/div>/, rootHtml(ssrBody, route), 'root', route)
    if (ssrBody.app && ssrBody.pages?.length) html = html.replace('</head>', `${chunkPreloads(ssrBody.pages)}  </head>`)
    if (ssrBody.ogImage) {
      const oi = esc(ssrBody.ogImage)
      html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${oi}" />`)
      html = html.replace(/<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${oi}" />`)
    }
    const ld = JSON.stringify(ssrBody.schema).replace(/</g, '\\u003c')
    html = html.replace('</head>', `  <script type="application/ld+json" id="json-ld-schema">${ld}</script>\n  </head>`)
    /* Sanity posts: the post data the server render used, so BlogPost.jsx hydrates without refetching. */
    if (ssrBody.preload) {
      const data = JSON.stringify(ssrBody.preload).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
      html = html.replace('</head>', `  <script>window.__SSM_POST__=${data}</script>\n  </head>`)
    }
  }
  if (route.startsWith('/p/portfolio-')) html = html.replace('</head>', PORTFOLIO_PRELOAD)
  else if (route.startsWith('/p/')) html = html.replace('</head>', PRICING_PRELOAD)
  if (ssrError && !body) html = html.replace('<div id="root"></div>', `<!-- ssr-bodies failed: ${ssrError} --><div id="root"></div>`)
  const outDir = join(DIST, route)
  mkdirSync(outDir, { recursive: true })
  const out = join(outDir, 'index.html')
  writeFileSync(out, html)
  if (!existsSync(out)) throw new Error(`prerender-heads: failed to write ${out}`)
}
/* Homepage: dist/index.html itself (every other route already has its own file above). */
if (prerenderBodies['/']) {
  const homeApp = ssr.get('/')
  let home = setTag(shell, /<div id="root"><\/div>/, homeApp?.app ? rootHtml(homeApp, '/') : `<div id="root">${renderBodyHtml(prerenderBodies['/'])}</div>`, 'root', '/')
  const ld = JSON.stringify(prerenderBodies['/'].schema).replace(/</g, '\\u003c')
  home = home.replace('</head>', `  <script type="application/ld+json" id="json-ld-schema">${ld}</script>\n  </head>`)
  if (homeApp?.app && homeApp.pages?.length) home = home.replace('</head>', `${chunkPreloads(homeApp.pages)}  </head>`)
  writeFileSync(join(DIST, 'index.html'), home)
  withBody++
}
/* The manifest is a build artefact only: keep it out of the deployed site. */
if (existsSync(MANIFEST_PATH)) rmSync(join(DIST, '.vite'), { recursive: true, force: true })
console.log(`prerender-heads: wrote ${routes.length} route shells (${withMeta} with their own title/description, ${withBody} with crawlable body + JSON-LD).`)
