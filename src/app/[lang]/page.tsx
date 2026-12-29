import type { CSSProperties } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { contact, isLocale, localeNames, locales } from "@/i18n/config";
import { dictionaries, skillSets } from "@/i18n/dictionaries";
import { CopyEmail } from "@/components/CopyEmail";
import { Effects } from "@/components/Effects";
import { NameField } from "@/components/NameField";
import { SkillSphere } from "@/components/SkillSphere";
import { ThemeToggle } from "@/components/ThemeToggle";

const at = (i: number) => ({ "--i": i }) as CSSProperties;
const keywords = ["AI", "ERP", "SignalR", "QR", "Excel", "Forms"];

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaries[lang];
  const sections = ["work", "path", "skills", "contact"] as const;

  return (
    <>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <header className="top">
        <a className="brand" href="#main" aria-label={t.name.join(" ")}>
          <Image src="/avatar.webp" alt="" width={48} height={48} unoptimized priority />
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
        <section className="hero">
          <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
          <NameField />
          <div className="hero-in">
            <h1>{t.name.join(" ")}</h1>
            <p className="role">{t.role}</p>
            <div className="ticker" dir="ltr" aria-hidden="true">
              <ul>{["React", "Next.js", "TypeScript", "SignalR", "Ant Design", "Claude", "React"].map((w, i) => <li key={i}>{w}</li>)}</ul>
            </div>
            <p className="intro">{t.intro}</p>
            <div className="actions">
              <a className="btn" href="#work" data-magnet>{t.hero.primary}</a>
              <a className="btn ghost-btn" href={contact.resume} download data-magnet>{t.hero.resume}</a>
            </div>
          </div>
          <p className="hint">{t.hero.hint}</p>
        </section>

        <div className="band" data-scrub aria-hidden="true" dir="ltr">
          {[skillSets[0], skillSets[5], skillSets[3]].map((set, i) => (
            <ul key={i}>{[...set, ...set].map((x, k) => <li key={k}>{x}</li>)}</ul>
          ))}
        </div>

        <section className="about wrap">
          <h2 data-reveal>{t.about.title}</h2>
          <p className="statement" data-scrub="read" style={{ "--n": t.about.lead.split(" ").length } as CSSProperties}>
            {t.about.lead.split(" ").map((w, i) => <span key={i} style={at(i)}>{w} </span>)}
          </p>
          <dl className="stats" data-reveal>
            {t.stats.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd><bdi dir="ltr" data-count>{x.value}</bdi></dd>
              </div>
            ))}
          </dl>
          <div className="principles">
            {t.about.points.map((p, i) => (
              <article key={p.t} data-reveal data-spot style={at(i)}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="wrap">
          <h2 data-reveal>{t.work.title}</h2>
          <p className="lead">{t.work.lead}</p>
          <ol className="deck">
            {t.work.items.map((p, i) => (
              <li className="card" key={p.name} data-spot data-scrub>
                <b className="word" aria-hidden="true" dir="ltr">{keywords[i]}</b>
                <div className="card-head">
                  <p className="org">{p.org}</p>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                </div>
                <ul className="points">{p.points.map((x, k) => <li key={x} style={at(k)}>{x}</li>)}</ul>
                <ul className="chips" dir="ltr">{p.stack.split(", ").map((x, k) => <li key={x} style={at(k)}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="path" className="wrap">
          <h2 data-reveal>{t.path.title}</h2>
          <ol className="timeline" data-scrub="read">
            {t.path.jobs.map((j) => (
              <li key={j.org} data-reveal>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.role}</h3>
                  <p className="org">{j.org}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
            <li data-reveal>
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
          <h2 data-reveal>{t.skills.title}</h2>
          <SkillSphere items={skillSets.flat()} />
          <dl className="skills">
            {t.skills.groups.map((group, g) => (
              <div key={group} data-reveal>
                <dt>{group}</dt>
                <dd>{skillSets[g].map((x, i) => <bdi key={x} style={at(i)}>{x}</bdi>)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact" data-spot>
          <div className="shout" data-scrub aria-hidden="true">
            <p>{[0, 1, 2, 3].map((i) => <span key={i}>{t.contact.big}</span>)}</p>
          </div>
          <h2 data-reveal>{t.contact.title}</h2>
          <p className="lead">{t.contact.lead}</p>
          <a className="mail" data-magnet href={`mailto:${contact.email}`}><bdi>{contact.email}</bdi></a>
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
