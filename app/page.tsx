"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cases, path, tracks, type Case, type TrackId } from "./data";

const EMAIL = "coulibalydavid31@gmail.com";
const ids = Object.keys(tracks) as TrackId[];

function Flow({ flow }: { flow: NonNullable<Case["flow"]> }) {
  return (
    <figure className="flow">
      <ol>
        {flow.columns.map((nodes, i) => (
          <li key={i}>
            {nodes.map(([name, detail]) => (
              <div className="node" key={name}>
                <strong>{name}</strong>
                <span>{detail}</span>
              </div>
            ))}
          </li>
        ))}
      </ol>
      <figcaption>{flow.note}</figcaption>
    </figure>
  );
}

function Bars({ bars }: { bars: NonNullable<Case["bars"]> }) {
  const max = Math.max(...bars.map((b) => b.seconds));
  return (
    <figure className="bars">
      <figcaption>Temps de déploiement d&apos;un service</figcaption>
      {bars.map((b, i) => (
        <div className="bar" key={b.label}>
          <span>{b.label}</span>
          <div>
            <i className={i ? "after" : ""} style={{ width: `${(b.seconds / max) * 100}%` }} />
          </div>
          <b>{b.seconds} s</b>
        </div>
      ))}
    </figure>
  );
}

function CaseStudy({ c }: { c: Case }) {
  return (
    <article className="case">
      <header>
        <p className="context">{c.context}</p>
        <h3>{c.title}</h3>
        <p className="problem">{c.problem}</p>
      </header>
      <div className="case-body">
        {c.flow && <Flow flow={c.flow} />}
        {c.bars && <Bars bars={c.bars} />}
        <ul>
          {c.work.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <p className="result">{c.result}</p>
        {c.links && (
          <p className="links">
            {c.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const [id, setId] = useState<TrackId>("cloud");
  const track = tracks[id];

  // /?profil=soc opens the page on that track, to send the right link to each recruiter
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("profil") as TrackId | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted && ids.includes(wanted)) setId(wanted);
  }, []);

  function choose(next: TrackId) {
    setId(next);
    window.history.replaceState(null, "", `?profil=${next}`);
  }

  return (
    <div data-track={id}>
      <nav className="top" aria-label="Navigation principale">
        <a href="#accueil" className="brand">David Coulibaly</a>
        <a href="#projets">Projets</a>
        <a href="#parcours">Parcours</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        <section id="accueil" className="hero">
          <div className="hero-text">
            <h1>Ingénieur Cloud, Réseaux et Cybersécurité</h1>
            <p className="lead">
              Je déploie des infrastructures, et j&apos;aime comprendre pourquoi elles tombent en panne. Diplômé de l&apos;ENSA
              Khouribga en 2026, je cherche un premier poste à Casablanca ou Rabat.
            </p>
            <p className="available">Disponible immédiatement</p>
          </div>
          <Image
            className="portrait"
            src="/david-coulibaly.jpg"
            alt="Portrait de David Coulibaly, bras croisés, en cravate"
            width={1000}
            height={1250}
            sizes="(max-width: 800px) 60vw, 380px"
            preload
          />
        </section>

        <section className="picker" aria-labelledby="picker-title">
          <h2 id="picker-title">Vous recrutez pour</h2>
          <div className="choices">
            {ids.map((t) => (
              <button key={t} data-track={t} aria-pressed={t === id} onClick={() => choose(t)}>
                {tracks[t].label}
              </button>
            ))}
          </div>
          <div className="panel" aria-live="polite">
            <p className="pitch">{track.pitch}</p>
            <ul className="skills">
              {track.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="actions">
              <a className="button" href={track.cv} download>
                Télécharger le CV {track.label}
              </a>
              <a className="button ghost" href={`mailto:${EMAIL}`}>
                M&apos;écrire
              </a>
            </p>
          </div>
        </section>

        <section id="projets">
          <h2>Ce que j&apos;ai construit</h2>
          {track.order.map((c) => (
            <CaseStudy key={c} c={cases[c]} />
          ))}
        </section>

        <section id="parcours" className="path">
          <h2>Parcours</h2>
          <ol>
            {path.map((p) => (
              <li key={p.what}>
                <span className="when">{p.when}</span>
                <div>
                  <strong>{p.what}</strong>
                  <span>{p.where}</span>
                </div>
              </li>
            ))}
          </ol>
          <dl>
            <dt>Certifications</dt>
            <dd>Cisco CCNA, Cisco CyberOps Associate, Fortinet NSE</dd>
            <dt>En préparation</dt>
            <dd>AWS Solutions Architect Associate, Microsoft SC-200</dd>
            <dt>Langues</dt>
            <dd>Français courant, anglais professionnel, bambara</dd>
          </dl>
        </section>

        <section id="contact" className="contact">
          <h2>Un poste à pourvoir&nbsp;? Parlons-en.</h2>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="links">
            <a href="https://www.linkedin.com/in/daouda-david-coulibaly-401b01242" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/Dave454545" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={track.cv} download>CV {track.label}</a>
          </p>
        </section>
      </main>
    </div>
  );
}
