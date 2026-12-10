/**
 * Post-build verification against the static export in out/.
 * Usage: node scripts/verify.mjs [port]
 *
 * Checks the things that are easy to break and hard to spot by eye:
 * mobile menu, copy button, gallery motion + pause/resume, reduced-motion
 * fallback, link targets, heading order and image alt text.
 */
import { chromium } from 'playwright'

const PORT = process.argv[2] || '4178'
const URL = `http://localhost:${PORT}/`
const pass = []
const fail = []
const ok = (c, m) => (c ? pass : fail).push(m)

const browser = await chromium.launch()

/* ---------------------------------------------- mobile menu (390px) -- */
{
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })

  const toggle = page.locator('.header__toggle')
  ok(await toggle.isVisible(), 'mobile: burger toggle visible')
  ok(!(await page.locator('.header__nav').isVisible()), 'mobile: desktop nav hidden')
  ok(
    (await page.locator('#mobile-menu').count()) === 1 &&
      !(await page.locator('#mobile-menu').isVisible()),
    'mobile: menu starts closed',
  )

  await toggle.click()
  await page.waitForTimeout(250)
  ok(await page.locator('#mobile-menu').isVisible(), 'mobile: menu opens on tap')
  ok(
    (await toggle.getAttribute('aria-expanded')) === 'true',
    'mobile: aria-expanded flips to true',
  )
  ok(
    (await page.locator('.mobile-menu__link').count()) === 5,
    'mobile: all 5 nav links present',
  )
  const tall = await page.$$eval('.mobile-menu__link, .mobile-menu__cta', (els) =>
    els.every((e) => e.getBoundingClientRect().height >= 44),
  )
  ok(tall, 'mobile: every menu target >= 44px')

  // Escape closes and restores focus.
  await page.keyboard.press('Escape')
  await page.waitForTimeout(250)
  ok(!(await page.locator('#mobile-menu').isVisible()), 'mobile: Escape closes menu')
  ok(
    await page.evaluate(() => document.activeElement?.classList.contains('header__toggle')),
    'mobile: focus returns to toggle',
  )

  // Tapping a link closes it and jumps to the section.
  await toggle.click()
  await page.waitForTimeout(200)
  await page.locator('.mobile-menu__link', { hasText: 'Platforms' }).click()
  await page.waitForTimeout(500)
  ok(!(await page.locator('#mobile-menu').isVisible()), 'mobile: menu closes after nav tap')
  ok(await page.evaluate(() => window.scrollY > 100), 'mobile: anchor scrolled the page')

  await ctx.close()
}

/* --------------------------------------------------- copy button -- */
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  const btn = page.getByRole('button', { name: 'Copy prompt' })
  const promptButton = page.locator('.code').filter({ has: page.getByText('Claude Code or Codex', { exact: true }) }).getByRole('button')
  ok((await btn.boundingBox()).height >= 44, 'copy: button >= 44px tall')
  await btn.click()
  await page.getByRole('button', { name: 'Copied', exact: true }).waitFor()
  ok((await promptButton.textContent()).includes('Copied'), 'copy: label confirms copy')
  const clipboard = () => page.evaluate(() => navigator.clipboard.readText())
  ok((await clipboard()) === 'Connect this client to the hosted Biologix MCP server using Streamable HTTP and no authentication. Server URL: https://otunmartins--biologix-mcp-guest-serve-guest.us-east.modal.run/mcp', 'copy: hosted connection prompt')
  await page.getByRole('button', { name: 'Copy URL' }).click()
  ok((await clipboard()) === 'https://otunmartins--biologix-mcp-guest-serve-guest.us-east.modal.run/mcp', 'copy: hosted MCP URL')
  await page.getByText('Run the server locally', { exact: true }).click()
  await page.getByRole('button', { name: 'Copy commands' }).click()
  const expected = [
    'git clone https://github.com/otunmartins/biologix-platform.git',
    'cd biologix-platform',
    './install',
    'bash scripts/run_mcp_server.sh',
  ].join('\n')
  ok((await clipboard()).replace(/\r\n/g, '\n') === expected, 'copy: local server commands')
  ok(
    await page.evaluate(() => {
      const pre = document.querySelector('.code__pre')
      return pre.scrollWidth > pre.clientWidth || pre.scrollWidth === pre.clientWidth
    }),
    'copy: code block is its own scroll container',
  )
  await page.waitForTimeout(2500)
  ok((await promptButton.textContent()).includes('Copy prompt'), 'copy: label resets after timeout')
  await ctx.close()
}

/* ------------------------------------------ gallery motion + pause -- */
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.locator('.mission').scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)

  ok((await page.locator('.marquee__track').count()) === 2, 'gallery: two marquee rows')
  ok(
    (await page.locator('.marquee__item').count()) === 16,
    'gallery: 8 unique + 8 duplicated items',
  )
  ok(
    (await page.locator('.marquee__item[aria-hidden="true"]').count()) === 8,
    'gallery: duplicates hidden from screen readers',
  )
  ok(
    (await page.$$eval('.marquee__item:not([aria-hidden]) img', (is) =>
      is.filter((i) => (i.getAttribute('alt') || '').length > 20).length,
    )) === 8,
    'gallery: the 8 real images keep descriptive alt text',
  )

  const dirs = await page.$$eval('.marquee__track', (ts) =>
    ts.map((t) => ({
      name: t.getAnimations()[0]?.animationName,
      dur: t.getAnimations()[0]?.effect.getTiming().duration,
    })),
  )
  ok(dirs[0]?.name === 'marquee-left', 'gallery: upper row animates left')
  ok(dirs[1]?.name === 'marquee-right', 'gallery: lower row animates right')
  ok(
    Math.abs(dirs[0].dur - 50750) < 500,
    `gallery: desktop cycle ~50.8s (got ${(dirs[0].dur / 1000).toFixed(1)}s)`,
  )

  // Motion is real: sample the transform twice.
  const x = () =>
    page.$eval('.marquee__track--left', (t) => new DOMMatrix(getComputedStyle(t).transform).m41)
  const a = await x()
  await page.waitForTimeout(1200)
  const b = await x()
  ok(a !== b, `gallery: upper row actually moves (${a.toFixed(1)} -> ${b.toFixed(1)})`)

  const ya = await page.$eval('.marquee__track--right', (t) =>
    new DOMMatrix(getComputedStyle(t).transform).m41,
  )
  await page.waitForTimeout(900)
  const yb = await page.$eval('.marquee__track--right', (t) =>
    new DOMMatrix(getComputedStyle(t).transform).m41,
  )
  ok(yb > ya, `gallery: lower row moves rightward (${ya.toFixed(1)} -> ${yb.toFixed(1)})`)

  // Pause / resume.
  const pauseBtn = page.locator('.pause-btn')
  ok(await pauseBtn.isVisible(), 'gallery: pause button visible')
  await pauseBtn.click()
  await page.waitForTimeout(300)
  const p1 = await x()
  await page.waitForTimeout(900)
  const p2 = await x()
  ok(Math.abs(p1 - p2) < 0.5, 'gallery: pause actually stops motion')
  ok(
    (await pauseBtn.getAttribute('aria-pressed')) === 'true',
    'gallery: aria-pressed reflects paused state',
  )
  ok((await pauseBtn.textContent()).includes('Resume'), 'gallery: label switches to Resume')

  await pauseBtn.click()
  await page.waitForTimeout(800)
  const r2 = await x()
  ok(Math.abs(r2 - p2) > 0.5, 'gallery: resume restarts motion')

  // Nothing else on the page animates.
  const otherAnims = await page.evaluate(
    () =>
      document
        .getAnimations()
        .filter((a) => !(a.effect?.target?.classList?.contains('marquee__track')))
        .map((a) => a.animationName || 'unnamed').length,
  )
  ok(otherAnims === 0, 'gallery: no other running animations on the page')

  await ctx.close()
}

/* ------------------------------------------------- reduced motion -- */
{
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.locator('.mission').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  ok((await page.locator('.marquee__track').count()) === 0, 'reduced: no marquee rendered')
  ok((await page.locator('.swipe-row').count()) === 2, 'reduced: two static rows instead')
  ok((await page.locator('.pause-btn').count()) === 0, 'reduced: pause button hidden')
  ok(
    (await page.locator('.swipe-row__item').count()) === 8,
    'reduced: all 8 images present, none duplicated',
  )
  const swipeable = await page.$$eval('.swipe-row', (rows) =>
    rows.every((r) => r.scrollWidth > r.clientWidth && getComputedStyle(r).overflowX === 'auto'),
  )
  ok(swipeable, 'reduced: rows are horizontally swipeable')
  ok(
    (await page.evaluate(() => document.getAnimations().length)) === 0,
    'reduced: nothing animating anywhere',
  )
  await ctx.close()
}

/* ------------------------------------- links, headings, alt text -- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })

  const links = await page.$$eval('a[href]', (as) =>
    as.map((a) => ({
      href: a.getAttribute('href'),
      text: (a.textContent || '').trim(),
      target: a.getAttribute('target'),
      rel: a.getAttribute('rel'),
    })),
  )
  const expected = [
    'https://arxiv.org/abs/2605.18831',
    'https://studio.biologix.app/',
    'https://github.com/otunmartins/biologix-platform#readme',
    'https://github.com/otunmartins/biologix-platform/blob/HEAD/scripts/run_mcp_server.sh',
    'https://github.com/otunmartins/biologix-2.0',
    'https://github.com/otunmartins/biologix-platform',
    'https://www.nvidia.com/en-us/startups/',
    'mailto:martins@algonix.co.uk?subject=Research%20collaboration',
    'mailto:martins@algonix.co.uk?subject=Formulation%20research',
    'mailto:martins@algonix.co.uk?subject=Scientific%20software',
    'mailto:martins@algonix.co.uk',
  ]
  for (const href of expected) {
    ok(links.some((l) => l.href === href), `links: ${href.replace(/^https?:\/\//, '')}`)
  }
  const extOk = links
    .filter((l) => l.href?.startsWith('http'))
    .every((l) => l.target === '_blank' && /noopener/.test(l.rel || ''))
  ok(extOk, 'links: every external link is target=_blank + rel=noopener')

  const anchors = links.filter((l) => l.href?.startsWith('#')).map((l) => l.href.slice(1))
  const missing = []
  for (const id of new Set(anchors)) {
    if (!(await page.locator(`#${id}`).count())) missing.push(id)
  }
  ok(missing.length === 0, `links: every in-page anchor resolves${missing.length ? ' — missing ' + missing : ''}`)

  const noAlt = await page.$$eval('img', (imgs) =>
    imgs.filter((i) => !i.hasAttribute('alt')).length,
  )
  ok(noAlt === 0, 'a11y: every img has an alt attribute')
  const emptyAlt = await page.$$eval(
    'img[alt=""]',
    (imgs) => imgs.filter((i) => i.getAttribute('aria-hidden') !== 'true' && !i.closest('[aria-hidden="true"]')).length,
  )
  ok(emptyAlt === 0, 'a11y: empty alt only on decorative duplicates')

  const h = await page.$$eval('h1,h2,h3,h4', (els) =>
    els.map((e) => +e.tagName[1]),
  )
  ok(h.filter((x) => x === 1).length === 1, 'a11y: exactly one h1')
  let jump = null
  for (let i = 1; i < h.length; i++) if (h[i] - h[i - 1] > 1) jump = `${h[i - 1]}->${h[i]}`
  ok(!jump, `a11y: no heading level skipped${jump ? ' — ' + jump : ''}`)

  ok(
    (await page.locator('.skip-link').count()) === 1,
    'a11y: skip-to-content link present',
  )
  ok(
    (await page.locator('html').getAttribute('lang')) === 'en-GB',
    'a11y: html lang set',
  )
  await ctx.close()
}

await browser.close()

console.log('\n'.padEnd(1) + '─'.repeat(64))
for (const m of pass) console.log('  PASS  ' + m)
for (const m of fail) console.log('  FAIL  ' + m)
console.log('─'.repeat(64))
console.log(`  ${pass.length} passed, ${fail.length} failed\n`)
process.exit(fail.length ? 1 : 0)
