import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000"
const isLocal = ["localhost", "127.0.0.1"].includes(new URL(baseUrl).hostname)
const failures = []

async function check(name, run) {
  try {
    await run()
    console.log(`PASS ${name}`)
  } catch (error) {
    failures.push(`${name}: ${error.message}`)
    console.error(`FAIL ${name}: ${error.message}`)
  }
}

const get = (path, accept) =>
  fetch(new URL(path, baseUrl), {
    headers: accept ? { Accept: accept } : undefined,
    redirect: "follow",
  })

await check("homepage negotiates Markdown", async () => {
  const response = await get("/", "text/markdown")
  const body = await response.text()
  assert.equal(response.status, 200)
  assert.match(response.headers.get("content-type") ?? "", /^text\/markdown/i)
  assert.match(
    response.headers.get("vary") ?? "",
    /(?:^|,)\s*accept\s*(?:,|$)/i
  )
  assert.ok(
    body.length > 500,
    "Markdown homepage should contain useful content"
  )
})

await check(
  "homepage keeps HTML for browsers and varies by Accept",
  async () => {
    const response = await get("/", "text/html")
    const body = await response.text()
    assert.equal(response.status, 200)
    assert.match(response.headers.get("content-type") ?? "", /text\/html/i)
    if (!isLocal) {
      assert.match(
        response.headers.get("vary") ?? "",
        /(?:^|,)\s*accept\s*(?:,|$)/i
      )
    }
    assert.match(body, /<h1\b/i)
    assert.match(body, /Tu mascota/i)
    assert.match(body, /app para estudiar en Windows/i)
    assert.match(
      body,
      /<title>Nombre provisional \| App para estudiar en Windows/i
    )
    assert.match(body, /"keywords":"[^"]*mascota virtual para estudiar/i)
    const visibleText = body
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&[^;]+;/g, " ")
      .replace(/\s+/g, " ")
      .trim()
    assert.ok(
      visibleText.length >= 3000,
      `Expected at least 3,000 characters of server-rendered page text, got ${visibleText.length}`
    )
    // Proporción texto/marcado sin los <script> (el payload RSC de Next repite
    // el texto y no se puede quitar).
    const markup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    const ratio = visibleText.length / markup.length
    assert.ok(
      ratio >= 0.05,
      `Expected a text/markup ratio of at least 5%, got ${(ratio * 100).toFixed(1)}%`
    )
    // Los términos de producto del JSON-LD y meta keywords deben verse en la página.
    for (const term of [
      "app para estudiar en Windows",
      "mascota virtual para estudiar",
      "acompañamiento de estudio",
    ]) {
      assert.ok(
        visibleText.toLowerCase().includes(term.toLowerCase()),
        `Product term "${term}" should be visible on the homepage`
      )
    }
    const levels = [...body.matchAll(/<h([1-6])\b/gi)].map(([, n]) => +n)
    assert.equal(levels.filter((n) => n === 1).length, 1, "Exactly one H1")
    levels.forEach((n, i) =>
      assert.ok(
        i === 0 || n <= levels[i - 1] + 1,
        `Heading levels skip from h${levels[i - 1]} to h${n}`
      )
    )
  }
)

await check("English trust URLs redirect to the Spanish pages", async () => {
  for (const [from, to] of [
    ["/about", "/sobre"],
    ["/contact", "/contacto"],
    ["/privacy", "/privacidad"],
  ]) {
    for (const accept of ["text/html", "text/markdown"]) {
      const response = await fetch(new URL(from, baseUrl), {
        headers: { Accept: accept },
        redirect: "manual",
      })
      assert.equal(response.status, 308, `${from} (${accept}) should be 308`)
      assert.equal(
        new URL(response.headers.get("location"), baseUrl).pathname,
        to,
        `${from} should redirect to ${to}`
      )
    }
  }
})

await check("Vercel static homepage config varies by Accept", async () => {
  const config = JSON.parse(await readFile("vercel.json", "utf8"))
  const homepageRoute = config.routes.find((route) => route.src === "/")
  const varyTransform = homepageRoute?.transforms.find(
    (transform) =>
      transform.type === "response.headers" &&
      transform.op === "append" &&
      transform.target?.key.toLowerCase() === "vary" &&
      transform.args === "Accept"
  )
  assert.ok(homepageRoute?.continue)
  assert.ok(varyTransform, "Expected an edge transform that appends Accept")
})

await check("unknown Markdown URL returns an agent-friendly 404", async () => {
  const response = await get(
    `/__agent-readiness-probe-${Date.now()}`,
    "text/markdown"
  )
  const body = await response.text()
  assert.equal(response.status, 404)
  assert.match(response.headers.get("content-type") ?? "", /^text\/markdown/i)
  assert.match(body, /dirección solicitada no existe/i)
  assert.match(body, /https:\/\/[^\s)]+\/(sitemap\.xml|llms\.txt)/i)
})

await check("unknown browser URL keeps an HTML 404 page", async () => {
  const response = await get(
    `/__agent-readiness-html-${Date.now()}`,
    "text/html"
  )
  const body = await response.text()
  assert.equal(response.status, 404)
  assert.match(response.headers.get("content-type") ?? "", /text\/html/i)
  assert.match(body, /Esta página no existe/i)
})

for (const path of ["/sobre", "/contacto", "/privacidad"]) {
  await check(
    `${path} is server-rendered with substantive content`,
    async () => {
      const response = await get(path, "text/html")
      const body = await response.text()
      const text = body
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<[^>]+>/g, " ")
      assert.equal(response.status, 200)
      assert.match(response.headers.get("content-type") ?? "", /text\/html/i)
      assert.ok(
        text.length >= 500,
        `Expected at least 500 characters of HTML text, got ${text.length}`
      )
    }
  )
}

await check("llms.txt, sitemap, and robots.txt are published", async () => {
  const [llms, sitemap, robots] = await Promise.all([
    get("/llms.txt", "text/plain"),
    get("/sitemap.xml"),
    get("/robots.txt", "text/plain"),
  ])
  const [llmsBody, sitemapBody, robotsBody] = await Promise.all([
    llms.text(),
    sitemap.text(),
    robots.text(),
  ])
  assert.equal(llms.status, 200)
  assert.match(llmsBody, /^## When to use this/m)
  assert.match(llmsBody, /students who study at a Windows computer/i)
  assert.match(llmsBody, /no public download/i)
  assert.match(llmsBody, /Accept: text\/markdown/i)
  assert.equal(sitemap.status, 200)
  assert.match(
    sitemapBody,
    /<loc>https:\/\/proyecto-final-cyan-eight\.vercel\.app\//
  )
  for (const path of ["sobre", "contacto", "privacidad"]) {
    assert.match(sitemapBody, new RegExp(`<loc>[^<]+/${path}</loc>`))
  }
  // Las URL que solo redirigen no van en el sitemap.
  for (const path of ["about", "contact", "privacy"]) {
    assert.doesNotMatch(sitemapBody, new RegExp(`<loc>[^<]+/${path}</loc>`))
  }
  assert.equal(robots.status, 200)
  assert.match(
    robotsBody,
    /Sitemap:\s+https:\/\/proyecto-final-cyan-eight\.vercel\.app\/sitemap\.xml/i
  )
})

if (failures.length) {
  process.exitCode = 1
} else {
  console.log("Agent readiness checks passed.")
}
