import Link from 'next/link';
import { Source_Serif_4 } from 'next/font/google';
import type { Dictionary, Locale } from '@/content/dictionaries';
import { homePhoto, homeV2 } from '@/content/home-v2';
import { publications, type Publication } from '@/content/publications';
import { siteConfig } from '@/content/site';
import {
  academicTrack,
  professionalTrack,
  timelineYears,
  type TimelineEntry,
} from '@/content/timeline';
import './v2.css';

const serif = Source_Serif_4({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-serif-v2',
  display: 'swap',
});

const monthsEn: Record<string, string> = {
  fev: 'Feb', abr: 'Apr', mai: 'May', ago: 'Aug', set: 'Sep', out: 'Oct', dez: 'Dec',
  atual: 'present', 'em andamento': 'ongoing',
};

/** Os períodos são escritos em português em content/timeline.ts. */
const formatPeriod = (period: string, lang: Locale) =>
  lang === 'pt'
    ? period
    : period.replace(/em andamento|[a-zç]+/g, (w) => monthsEn[w] ?? w[0].toUpperCase() + w.slice(1));

const external = { target: '_blank', rel: 'noopener noreferrer' };

function Facts({ items }: { items: string[][] }) {
  return (
    <ul className="facts">
      {items.map(([title, text]) => (
        <li key={title}>
          <b>{title}</b>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

function Track({
  entries,
  className,
  lang,
}: {
  entries: TimelineEntry[];
  className: string;
  lang: Locale;
}) {
  const en = lang === 'en';

  return (
    <>
      {entries.map(
        (e) =>
          e.rows && (
            <div
              key={e.id}
              className={`it ${className}${e.id.startsWith('mba') ? ' mba' : ''}`}
              style={{ gridRow: `${e.rows[0]} / ${e.rows[1]}` }}
            >
              <b>{en ? e.titleEn : e.titlePt}</b>
              <small className="period">{formatPeriod(e.period, lang)}</small>
              {e.descriptionPt && <small>{en ? e.descriptionEn : e.descriptionPt}</small>}
            </div>
          ),
      )}
    </>
  );
}

export default function HomeV2({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = homeV2[lang];
  const en = lang === 'en';
  const status: Record<Publication['status'], string> = {
    published: dict.publications.statusPublished,
    'in-progress': dict.publications.statusInProgress,
    accepted: dict.publications.statusAccepted,
    thesis: t.thesisStatus,
  };
  const sorted = [...publications].sort((a, b) => parseInt(b.year) - parseInt(a.year));

  return (
    <div className={`v2 ${serif.variable}`} id="inicio">
      <header>
        <div className="in">
          <a className="logo" href="#inicio">
            {siteConfig.name}
          </a>
          <nav aria-label={t.nav.label}>
            <a href="#sobre">{t.nav.about}</a>
            <a href="#atuacao">{t.nav.areas}</a>
            <a href="#publications">{dict.nav.publications}</a>
            <a href="#trajectory">{dict.nav.trajectory}</a>
            <a href="#contact">{dict.nav.contact}</a>
          </nav>
          <div className="lang">
            <Link href="/pt" aria-current={en ? undefined : 'page'} aria-label="Português">
              PT
            </Link>
            <Link href="/en" aria-current={en ? 'page' : undefined} aria-label="English">
              EN
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={homePhoto} alt={t.photoAlt} width={905} height={908} />
          <div className="in">
            <h1>
              Izialber <em>Muniz</em>
            </h1>
            <p className="lead">{dict.hero.headline}.</p>
            <p className="role">{t.role}</p>
            <div className="btns">
              <a className="btn on" href="#publications">
                {dict.hero.ctaPrimary}
              </a>
              <a className="btn" href="#contact">
                {dict.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        <section id="sobre" className="alt">
          <div className="in">
            <div className="two">
              <h2>
                {t.aboutTitle[0]} <em>{t.aboutTitle[1]}</em>
              </h2>
              <div className="bio soft">
                {t.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <Facts items={t.facts} />
          </div>
        </section>

        <section id="atuacao" className="alt" style={{ paddingTop: 0 }}>
          <div className="in">
            <h2>{t.areasTitle}</h2>
            <ul className="areas">
              {t.areas.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p className="soft">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="publications">
          <div className="in">
            <h2>{t.publicationsTitle}</h2>
            <ol className="pubs">
              {sorted.map((p) => (
                <li key={p.id}>
                  <div className="when">
                    {parseInt(p.year)}
                    <small>{status[p.status]}</small>
                  </div>
                  <div>
                    <h3>{en ? p.titleEn : p.titlePt}</h3>
                    <p>
                      {((en && p.venueEn) || p.venue).replace(/\.$/, '').replace('p. ', 'p.\u00a0')}.
                      {p.coauthors && ` ${t.coauthorsPrefix} ${p.coauthors.replace(' e ', en ? ' and ' : ' e ')}.`}
                    </p>
                  </div>
                  <div className="go">
                    {p.link ? (
                      <a href={p.link} {...external}>
                        {dict.publications.viewLink} →
                      </a>
                    ) : (
                      <span className="soft">{dict.publications.linkPending}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="trajectory" className="alt">
          <div className="in">
            <div className="two">
              <h2>
                {t.timelineTitle[0]} <em>{t.timelineTitle[1]}</em>
              </h2>
              <p className="soft">{t.timelineIntro}</p>
            </div>
            <div className="par">
              <h3>{t.tracks[0]}</h3>
              <h3>{t.tracks[1]}</h3>
              <i className="spine" />
              {[[3, t.today] as [number, string], ...timelineYears].map(([row, year]) => (
                <div key={row} className="yr" style={{ gridRow: row }} aria-hidden="true">
                  <span>{year}</span>
                </div>
              ))}
              <Track entries={professionalTrack} className="pro" lang={lang} />
              <Track entries={academicTrack} className="aca" lang={lang} />
            </div>
            <Facts items={t.together} />
          </div>
        </section>

        <section id="contact" className="end">
          <div className="in two">
            <h2>{dict.contact.title}</h2>
            <div>
              <p className="soft">{dict.contact.intro}</p>
              <a className="mail" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email.toLowerCase()}
              </a>
              <div className="links">
                <a className="btn" href={siteConfig.linkedinUrl} {...external}>
                  {dict.contact.linkedinLabel}
                </a>
                <a className="btn" href={siteConfig.lattesUrl} {...external}>
                  {dict.contact.lattesLabel}
                </a>
                <a className="btn" href={siteConfig.orcidUrl} {...external}>
                  {dict.contact.orcidLabel}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="in">
          <span>
            © {new Date().getFullYear()} {siteConfig.name}. {dict.footer.rights}
          </span>
          <span>{dict.footer.location}</span>
        </div>
      </footer>
    </div>
  );
}
