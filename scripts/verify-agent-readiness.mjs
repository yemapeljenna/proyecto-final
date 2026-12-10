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
    assert.match(body, /Estudia en Windows con una mascota/i)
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
      visibleText.length >= 2000,
      `Expected at least 2,000 characters of server-rendered page text, got ${visibleText.length}`
    )
  }
)

await check("Vercel static homepage config varies by Accept", async () => {
  const config = JSON.parse(await readFile("vercel.json", "utf8"))
  const homepageHeaders = config.headers.find((rule) => rule.source === "/")
  const vary = homepageHeaders?.headers.find(
    (header) => header.key.toLowerCase() === "vary"
  )?.value
  assert.match(vary ?? "", /(?:^|,)\s*accept\s*(?:,|$)/i)
  for (const header of [
    "RSC",
    "Next-Router-State-Tree",
    "Next-Router-Prefetch",
    "Next-Router-Segment-Prefetch",
  ]) {
    assert.match(vary, new RegExp(`(?:^|,)\\s*${header}\\s*(?:,|$)`, "i"))
  }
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

for (const path of [
  "/sobre",
  "/contacto",
  "/privacidad",
  "/about",
  "/contact",
  "/privacy",
]) {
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
      if (["/about", "/contact", "/privacy"].includes(path)) {
        assert.match(body, /<main[^>]*lang="en"/i)
        assert.match(body, /<title>[^<]+\| Nombre provisional<\/title>/i)
        assert.match(
          body,
          new RegExp(`<link rel="canonical" href="[^\\"]+${path}"`)
        )
      }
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
  for (const path of ["about", "contact", "privacy"]) {
    assert.match(sitemapBody, new RegExp(`<loc>[^<]+/${path}</loc>`))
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
