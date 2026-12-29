import { notFound } from "next/navigation";
import { contact, isLocale, localeNames, locales } from "@/i18n/config";
import { dictionaries, skillSets } from "@/i18n/dictionaries";
import { CopyEmail } from "@/components/CopyEmail";
import { Effects } from "@/components/Effects";
import { Phone, Shot } from "@/components/Shot";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Work } from "@/components/Work";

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
        <section className="hero">
          <div className="hero-in">
            <h1>{t.name.join(" ")}</h1>
            <div className="hero-text">
              <p className="role">{t.role}</p>
              <p className="intro">{t.intro}</p>
              <div className="actions">
                <a className="btn" href="#work">{t.hero.primary}</a>
                <a className="btn ghost-btn" href={contact.resume} download>{t.hero.resume}</a>
              </div>
            </div>
            <dl className="stats">
              {t.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd><bdi dir="ltr">{s.value}</bdi></dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="stage" role="img" aria-label={t.hero.shots}>
            <div className="window">
              <div className="chrome" aria-hidden="true"><i /><i /><i /></div>
              <Shot index={4} />
            </div>
            <Phone />
          </div>
        </section>

        <section className="about wrap">
          <h2>{t.about.title}</h2>
          <p className="statement">{t.about.lead}</p>
          <div className="principles">
            {t.about.points.map((p) => (
              <article key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="wrap">
          <h2>{t.work.title}</h2>
          <p className="lead">{t.work.lead}</p>
          <Work work={t.work} />
          <p className="note">{t.work.note}</p>
        </section>

        <section id="path" className="wrap">
          <h2>{t.path.title}</h2>
          <ol className="timeline">
            {t.path.jobs.map((j) => (
              <li key={j.org}>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.role}</h3>
                  <p className="org">{j.org}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
            <li>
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
          <h2>{t.skills.title}</h2>
          <dl className="skills">
            {t.skills.groups.map((group, g) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{skillSets[g].map((x) => <bdi key={x}>{x}</bdi>)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact">
          <h2>{t.contact.title}</h2>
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
