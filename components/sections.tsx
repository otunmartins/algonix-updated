/**
 * Static sections of the homepage, in document order.
 * These are all server components — no client JavaScript ships for them.
 */
import {
  ACCESS,
  COLLAB,
  ENGINEERING,
  FLAGSHIP,
  HERO,
  NEWSROOM,
  PLATFORMS,
  PRESS_BAR,
  RESEARCH_GOAL,
  RESOURCES,
  SITE,
} from '@/lib/content'
import CopyButton from './CopyButton'
import Picture from './Picture'
import { Wordmark } from './Logo'

/* -------------------------------------------------------------- 01 Hero -- */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="h1 hero__title">
            {HERO.titleLead}
            <br />
            <span className="accent">{HERO.titleAccent}</span>
          </h1>
          <p className="lead hero__body">{HERO.body}</p>
          <div className="hero__actions">
            <a href={HERO.primary.href} className="btn btn--primary">
              {HERO.primary.label}
            </a>
            <a href={HERO.secondary.href} className="link">
              {HERO.secondary.label}
            </a>
          </div>
        </div>
      </div>
      <div className="hero__media">
        <Picture
          name="hero"
          alt={HERO.imageAlt}
          priority
          sizes="(min-width: 64rem) 50vw, 100vw"
          className="cover hero__img"
        />
      </div>
    </section>
  )
}

export function PressBar() {
  return (
    <aside className="pressbar" aria-label="Latest press release">
      <div className="pressbar__inner container">
        <p className="pressbar__kicker">{PRESS_BAR.kicker}</p>
        <p className="pressbar__headline">{PRESS_BAR.headline}</p>
        <a href={PRESS_BAR.link.href} className="link link--navy pressbar__link">
          {PRESS_BAR.link.label}
        </a>
      </div>
    </aside>
  )
}

/* --------------------------------------------------------- 02 Flagship -- */
export function Flagship() {
  return (
    <section id="biologix" className="section flagship" aria-labelledby="flagship-title">
      <div className="container">
        <div className="flagship__grid">
          <figure className="flagship__figure">
            <Picture
              name="poly"
              alt={FLAGSHIP.imageAlt}
              sizes="(min-width: 64rem) 46vw, 100vw"
              className="flagship__img"
            />
            <figcaption className="caption flagship__caption">
              {FLAGSHIP.caption}
            </figcaption>
          </figure>

          <div className="flagship__copy">
            <p className="eyebrow">{FLAGSHIP.eyebrow}</p>
            <h2 id="flagship-title" className="flagship__title">
              {FLAGSHIP.title}
            </h2>
            <p className="h3 flagship__subtitle">{FLAGSHIP.subtitle}</p>
            <div className="prose flagship__prose">
              {FLAGSHIP.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="flagship__actions">
              <a href={FLAGSHIP.primary.href} className="btn btn--primary">
                {FLAGSHIP.primary.label}
              </a>
              <a
                href={FLAGSHIP.secondary.href}
                className="link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {FLAGSHIP.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="goal">
          <div className="goal__copy">
            <p className="eyebrow">{RESEARCH_GOAL.eyebrow}</p>
            <h3 className="h3 goal__title">{RESEARCH_GOAL.title}</h3>
            <p className="goal__body">{RESEARCH_GOAL.body}</p>
          </div>
          <div className="goal__media">
            <Picture
              name="vax"
              alt={RESEARCH_GOAL.imageAlt}
              sizes="(min-width: 64rem) 30vw, 100vw"
              className="cover goal__img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------- 03 Access -- */
function CopyBlock({ title, text, label }: { title: string; text: string; label: string }) {
  return (
    <div className="code">
      <div className="code__head">
        <span className="code__label">{title}</span>
        <CopyButton text={text} label={label} />
      </div>
      <pre className="code__pre" tabIndex={0} aria-label={title} style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
        <code>{text}</code>
      </pre>
    </div>
  )
}

export function Access() {
  return (
    <section id="access" className="section section--lavender" aria-labelledby="access-title">
      <div className="container">
        <p className="eyebrow">{ACCESS.eyebrow}</p>
        <h2 id="access-title" className="h2 access__title">
          {ACCESS.title}
        </h2>

        <div className="access__grid">
          {/* Studio */}
          <div className="panel panel--studio">
            <p className="eyebrow">{ACCESS.studio.eyebrow}</p>
            <h3 className="h3 panel__title">{ACCESS.studio.title}</h3>
            <div className="prose panel__prose">
              {ACCESS.studio.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <a
              href={ACCESS.studio.cta.href}
              className="btn btn--primary panel__cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ACCESS.studio.cta.label}
            </a>
          </div>

          {/* MCP */}
          <div className="panel panel--mcp on-dark">
            <p className="eyebrow">{ACCESS.mcp.eyebrow}</p>
            <h3 className="h3 panel__title">{ACCESS.mcp.title}</h3>
            <p className="panel__intro">Copy this server URL to connect Biologix to Claude or ChatGPT.</p>
            <div className="code">
              <div className="code__head">
                <span className="code__label">Hosted MCP server URL</span>
                <CopyButton text={ACCESS.mcp.remoteUrl} label="Copy URL" />
              </div>
              <pre className="code__pre" aria-label="Hosted MCP server URL" style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}><code>{ACCESS.mcp.remoteUrl}</code></pre>
            </div>

            <p className="panel__outro"><strong>Claude.</strong> Open Plugins, then Connectors, and add a custom connector. Choose No sign-in, paste the URL above and save the connector under any name you like.</p>
            <p className="panel__outro"><strong>ChatGPT on the web.</strong> Open Plugins, select the plus button and choose Add custom MCP server. Choose any name for the plugin, paste the URL above and select No authentication. Review the permissions, create the plugin and install it. Availability depends on your account and workspace.</p>

            <p className="panel__outro">In Claude Code or Codex, paste this prompt into the chat to add the hosted server.</p>
            <CopyBlock title="Claude Code or Codex" text={ACCESS.mcp.prompt} label="Copy prompt" />

            <details className="panel__outro">
              <summary>Run the server locally</summary>
              <p className="panel__intro">{ACCESS.mcp.localHelp}</p>
              <CopyBlock title="Terminal" text={ACCESS.mcp.commands.join('\n')} label="Copy commands" />
            </details>

            <div className="panel__links">
              {ACCESS.mcp.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------ 04 Engineering -- */
export function Engineering() {
  return (
    <section
      id="engineering"
      className="section section--blue on-blue"
      aria-labelledby="engineering-title"
    >
      <div className="container">
        <p className="eyebrow">{ENGINEERING.eyebrow}</p>
        <h2 id="engineering-title" className="h2 eng__title">
          {ENGINEERING.title}
        </h2>

        <figure className="eng__figure">
          <Picture
            name="desk"
            alt={ENGINEERING.imageAlt}
            sizes="(min-width: 80rem) 1280px, 100vw"
            className="eng__img"
          />
          <figcaption className="caption eng__caption">{ENGINEERING.caption}</figcaption>
        </figure>

        <ul className="cols-3 eng__steps">
          {ENGINEERING.steps.map((s) => (
            <li key={s.title} className="ruled">
              <h3 className="h4 eng__step-title">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>

        <div className="eng__bench ruled">
          <p className="eyebrow">{ENGINEERING.benchmarkEyebrow}</p>
          <dl className="cols-3 eng__stats">
            {ENGINEERING.stats.map((s) => (
              <div key={s.label}>
                <dt className="eng__stat-value">{s.value}</dt>
                <dd className="eng__stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="eng__footnote">
            <p className="eng__caveat">{ENGINEERING.caveat}</p>
            <a
              href={ENGINEERING.link.href}
              className="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {ENGINEERING.link.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- 05 Platforms -- */
function Milestone({ step, status }: { step: number; status: string }) {
  const total = PLATFORMS.milestoneStages.length
  const stage = PLATFORMS.milestoneStages[step - 1]
  return (
    <p className="milestone">
      <span className="milestone__bars" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`milestone__bar${i < step ? ' milestone__bar--on' : ''}`}
          />
        ))}
      </span>
      <span className="milestone__status">
        <span className="visually-hidden">
          {`Development milestone ${step} of ${total}, ${stage}. Status: `}
        </span>
        {status}
      </span>
    </p>
  )
}

export function Platforms() {
  return (
    <section id="platforms" className="section" aria-labelledby="platforms-title">
      <div className="container">
        <p className="eyebrow">{PLATFORMS.eyebrow}</p>
        <h2 id="platforms-title" className="h2">
          {PLATFORMS.title}
        </h2>
        <p className="lead measure-wide platforms__intro">{PLATFORMS.intro}</p>

        <ul className="platforms__grid">
          {PLATFORMS.cards.map((card) => (
            <li key={card.key} className="pcard">
              <Picture
                name={card.key}
                alt={card.imageAlt}
                sizes="(min-width: 64rem) 46vw, 100vw"
                className="pcard__img"
              />
              <p className="eyebrow pcard__eyebrow">{card.eyebrow}</p>
              <h3 className="h3 pcard__title">{card.title}</h3>
              <p className="pcard__body">{card.body}</p>
              <Milestone step={card.milestone} status={card.status} />
            </li>
          ))}
        </ul>

        <p className="milestone-legend ruled">
          <span className="milestone-legend__label">
            {PLATFORMS.milestoneLegendLabel}
          </span>
          <span className="milestone-legend__stages">
            {PLATFORMS.milestoneStages.map((s, i) => (
              <span key={s}>
                {i > 0 && <span className="milestone-legend__sep" aria-hidden="true">/</span>}
                {s}
              </span>
            ))}
          </span>
        </p>
      </div>
    </section>
  )
}

/* -------------------------------------------------------- 07 Newsroom -- */
export function Newsroom() {
  return (
    <section id="newsroom" className="section" aria-labelledby="newsroom-title">
      <div className="container">
        <p className="eyebrow">{NEWSROOM.eyebrow}</p>
        <h2 id="newsroom-title" className="h2 news__title">
          {NEWSROOM.title}
        </h2>

        <Picture
          name="edin"
          alt={NEWSROOM.bannerAlt}
          sizes="(min-width: 80rem) 1280px, 100vw"
          className="news__banner"
        />

        <div className="news__grid">
          <article className="news__feature on-blue">
            <p className="news__kicker news__kicker--lime">{NEWSROOM.feature.kicker}</p>
            <h3 className="h2 news__feature-title">{NEWSROOM.feature.title}</h3>
            <p className="news__feature-body">{NEWSROOM.feature.body}</p>
            <a
              href={NEWSROOM.feature.link.href}
              className="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {NEWSROOM.feature.link.label}
            </a>
          </article>

          <ul className="news__list">
            {NEWSROOM.items.map((item) => (
              <li key={item.title} className="news__item ruled">
                <p className="news__kicker">{item.kicker}</p>
                <h3 className="h4 news__item-title">{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------- 08 Collaborations -- */
export function Collaborations() {
  return (
    <section className="collab-wrap" aria-labelledby="collab-title">
      <div className="collab">
        <div className="collab__media">
          <Picture
            name="partners"
            alt={COLLAB.imageAlt}
            sizes="(min-width: 64rem) 46vw, 100vw"
            className="cover collab__img"
          />
        </div>
        <div className="collab__copy">
          <div className="collab__copy-inner">
            <p className="eyebrow">{COLLAB.eyebrow}</p>
            <h2 id="collab-title" className="h2 collab__title">
              {COLLAB.titleLead}
              <br />
              <span className="accent">{COLLAB.titleAccent}</span>
            </h2>
            <p className="lead collab__body">{COLLAB.body}</p>
            <a href={COLLAB.cta.href} className="btn btn--primary">
              {COLLAB.cta.label}
            </a>
          </div>
        </div>
      </div>

      <div className="section section--lavender collab__steps-section">
        <div className="container">
          <ul className="cols-3">
            {COLLAB.steps.map((s) => (
              <li key={s.title} className="ruled">
                <h3 className="h4 collab__step-title">{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------- 09 Resources + footer -- */
export function Resources() {
  return (
    <section
      id="contact"
      className="section section--navy on-dark resources"
      aria-labelledby="resources-title"
    >
      <div className="container">
        <p className="eyebrow">{RESOURCES.eyebrow}</p>
        <h2 id="resources-title" className="h2 resources__title">
          {RESOURCES.title}
        </h2>

        <ul className="cols-3 resources__grid">
          {RESOURCES.items.map((item) => (
            <li key={item.title} className="ruled">
              <h3 className="h3 resources__item-title">{item.title}</h3>
              <p className="resources__item-body">{item.body}</p>
              <a
                href={item.link.href}
                className="link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="contact ruled">
          <h3 className="h3 contact__title">{RESOURCES.contactTitle}</h3>
          <div className="contact__actions">
            {RESOURCES.contactActions.map((a) => (
              <a key={a.href} href={a.href} className="btn btn--lime">
                {a.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container">
        <div className="footer__row ruled">
          <a href="#top" className="footer__brand" aria-label={`${SITE.name} — back to top`}>
            <Wordmark className="logo logo--lime" />
          </a>
          <p className="footer__email">
            <a href={`mailto:${SITE.email}`} className="footer__email-link">
              {SITE.email}
            </a>
          </p>
          <p className="footer__legal">{SITE.legal}</p>
        </div>
        <p className="footer__note">{SITE.illustrativeNote}</p>
      </div>
    </footer>
  )
}
