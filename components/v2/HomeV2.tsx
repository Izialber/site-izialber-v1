import Link from 'next/link';
import { Source_Serif_4 } from 'next/font/google';
import type { Dictionary } from '@/content/dictionaries';
import { homeV2 } from '@/content/home-v2';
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

function Track({ entries, className }: { entries: TimelineEntry[]; className: string }) {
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
              <b>{e.titlePt}</b>
              <small className="period">{e.period}</small>
              {e.descriptionPt && <small>{e.descriptionPt}</small>}
            </div>
          ),
      )}
    </>
  );
}

export default function HomeV2({ dict }: { dict: Dictionary }) {
  const status: Record<Publication['status'], string> = {
    published: dict.publications.statusPublished,
    'in-progress': dict.publications.statusInProgress,
    accepted: dict.publications.statusAccepted,
    thesis: `${dict.publications.statusThesis} em andamento`,
  };
  const sorted = [...publications].sort((a, b) => parseInt(b.year) - parseInt(a.year));

  return (
    <div className={`v2 ${serif.variable}`} id="inicio">
      <header>
        <div className="in">
          <a className="logo" href="#inicio">
            {siteConfig.name}
          </a>
          <nav aria-label="Seções">
            <a href="#sobre">Sobre</a>
            <a href="#atuacao">Atuação</a>
            <a href="#publications">{dict.nav.publications}</a>
            <a href="#trajectory">{dict.nav.trajectory}</a>
            <a href="#contact">{dict.nav.contact}</a>
          </nav>
          <div className="lang">
            <Link href="/pt" aria-current="page" aria-label="Português">
              PT
            </Link>
            <Link href="/en" aria-label="English">
              EN
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={homeV2.photo} alt={homeV2.photoAlt} width={905} height={908} />
          <div className="in">
            <h1>
              Izialber <em>Muniz</em>
            </h1>
            <p className="lead">{dict.hero.headline}.</p>
            <p className="role">{homeV2.role}</p>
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
                Do curso técnico ao mestrado, do chão de fábrica à <em>cibersegurança industrial</em>
              </h2>
              <div className="bio soft">
                {homeV2.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <Facts items={homeV2.facts} />
          </div>
        </section>

        <section id="atuacao" className="alt" style={{ paddingTop: 0 }}>
          <div className="in">
            <h2>Áreas de atuação</h2>
            <ul className="areas">
              {homeV2.areas.map(([title, text]) => (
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
            <h2>Publicações e pesquisa</h2>
            <ol className="pubs">
              {sorted.map((p) => (
                <li key={p.id}>
                  <div className="when">
                    {parseInt(p.year)}
                    <small>{status[p.status]}</small>
                  </div>
                  <div>
                    <h3>{p.titlePt}</h3>
                    <p>
                      {p.venue.replace(/\.$/, '').replace('p. ', 'p.\u00a0')}.
                      {p.coauthors && ` Com ${p.coauthors}.`}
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
                Duas trilhas, <em>um só percurso</em>
              </h2>
              <p className="soft">{homeV2.timelineIntro}</p>
            </div>
            <div className="par">
              <h3>Trilha profissional</h3>
              <h3>Trilha acadêmica</h3>
              <i className="spine" />
              {timelineYears.map(([row, year]) => (
                <div key={row} className="yr" style={{ gridRow: row }} aria-hidden="true">
                  <span>{year}</span>
                </div>
              ))}
              <Track entries={professionalTrack} className="pro" />
              <Track entries={academicTrack} className="aca" />
            </div>
            <Facts items={homeV2.together} />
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
