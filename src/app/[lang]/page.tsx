import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { contact, isLocale, localeNames, locales } from "@/i18n/config";
import { dictionaries, skillSets } from "@/i18n/dictionaries";
import { CopyEmail } from "@/components/CopyEmail";
import { Effects } from "@/components/Effects";
import { Studio } from "@/components/Studio";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Work } from "@/components/Work";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const sections = ["work", "path", "skills", "contact"] as const;

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <div className="progress" aria-hidden="true" />

      <header className="top">
        <a className="brand" href="#main" aria-label={t.name.join(" ")}>
          <span>{t.name[0][0]}</span>
        </a>
        <nav>
          {sections.map((s) => <a key={s} href={`#${s}`}>{t.nav[s]}</a>)}
        </nav>
        <div className="tools">
          <ul className="langs" aria-label={t.language}>
            {locales.map((l) => (
              <li key={l}>
                {/* A full navigation lets the browser morph one direction into the other. */}
                <a href={`/${l}/`} hrefLang={l} lang={l} title={localeNames[l]} aria-current={l === lang ? "page" : undefined}>
                  {l === "en" ? "EN" : l === "fa" ? "فا" : "ع"}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle label={t.theme} />
        </div>
      </header>

      <main id="main">
        <section className="hero" data-glow>
          <div className="girih" aria-hidden="true" />
          <div className="hero-copy">
            <h1>
              {t.name.map((word, i) => (
                <span className="word" key={word}><span style={at(i)}>{word} </span></span>
              ))}
            </h1>
            <p className="role">{t.role}</p>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <a className="btn" href="#work">{t.hero.primary}</a>
              <a className="btn ghost-btn" href={contact.resume} download>{t.hero.resume}</a>
            </div>
            <p className="based"><i aria-hidden="true" />{t.hero.based}</p>
            <dl className="stats">
              {t.stats.map((s, i) => (
                <div key={s.label} style={at(i)}>
                  <dt>{s.label}</dt>
                  <dd><bdi dir="ltr">{s.value}</bdi></dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="stage">
            <div className="tilt">
              <Studio studio={t.studio} mock={t.mock} prompts={t.prompts} />
              <ul className="floats" aria-hidden="true" dir="ltr">
                {["React", "TypeScript", "Next.js", "SignalR"].map((c, i) => <li key={c} style={at(i)}>{c}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true" dir="ltr">
          {[skillSets[0], skillSets[3]].map((set, row) => (
            <div className="track" key={row}>
              {[0, 1].map((copy) => (
                <ul key={copy}>{set.map((s) => <li key={s}>{s}</li>)}</ul>
              ))}
            </div>
          ))}
        </div>

        <section className="about wrap">
          <h2 data-reveal="wipe">{t.about.title}</h2>
          <p className="lead">{t.about.lead}</p>
          <div className="principles">
            {t.about.points.map((p, i) => (
              <article key={p.t} data-reveal="snap" data-glow style={at(i)}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="wrap">
          <h2 data-reveal="wipe">{t.work.title}</h2>
          <p className="lead">{t.work.lead}</p>
          <Work items={t.work.items} mock={t.mock} />
        </section>

        <section id="path" className="wrap">
          <h2 data-reveal="wipe">{t.path.title}</h2>
          <ol className="timeline">
            {t.path.jobs.map((j) => (
              <li key={j.org} data-reveal="slide">
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.role}</h3>
                  <p className="org">{j.org}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
            <li data-reveal="slide">
              <p className="when">{t.path.education.when}</p>
              <div>
                <h3>{t.path.education.role}</h3>
                <p className="org">{t.path.education.org}</p>
                <p>{t.path.languages}</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="skills" className="wrap">
          <h2 data-reveal="wipe">{t.skills.title}</h2>
          <div className="toolbox">
            {t.skills.groups.map((group, g) => (
              <div className="group" key={group} data-reveal="scatter">
                <h3>{group}</h3>
                <ul>
                  {skillSets[g].map((s, i) => <li key={s} style={at(i)}><bdi>{s}</bdi></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact" data-glow>
          <h2 data-reveal="wipe">{t.contact.title}</h2>
          <p className="lead">{t.contact.lead}</p>
          <a className="mail" href={`mailto:${contact.email}`}><bdi>{contact.email}</bdi></a>
          <div className="actions">
            <a className="btn" href={`mailto:${contact.email}`}>{t.contact.email}</a>
            <CopyEmail email={contact.email} copy={t.contact.copy} copied={t.contact.copied} />
            <a className="btn ghost-btn" href={`tel:${contact.phone}`}>{t.contact.call} <bdi dir="ltr">{contact.phoneLabel}</bdi></a>
            {contact.linkedin && <a className="btn ghost-btn" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </section>
      </main>

      <footer>{t.footer}</footer>
      <Effects lang={lang} />
    </>
  );
}
