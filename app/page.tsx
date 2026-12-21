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
    <article className="card case">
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
        <section id="accueil" className="bento">
          <div className="card wide tall intro">
            <h1>David Coulibaly, ingénieur Cloud, Réseaux et Cybersécurité</h1>
            <p>
              Je déploie des infrastructures, et j&apos;aime comprendre pourquoi elles tombent en panne. Diplômé de l&apos;ENSA
              Khouribga en 2026, je cherche un premier poste à Casablanca ou Rabat.
            </p>
            <p className="available">Disponible immédiatement</p>
            <p className="actions">
              <a className="button" href={track.cv} download>Télécharger mon CV</a>
              <a className="button soft" href={`mailto:${EMAIL}`}>M&apos;écrire</a>
            </p>
          </div>
          <div className="card tall photo">
            <Image
              src="/david-coulibaly.jpg"
              alt="Portrait de David Coulibaly, bras croisés, en cravate"
              width={1000}
              height={1250}
              sizes="(max-width: 1000px) 50vw, 290px"
              preload
            />
          </div>
          <div className="card blue">
            <h2>Clusters Kubernetes déployés</h2>
            <p className="number">5</p>
          </div>
          <div className="card peach">
            <h2>Machines surveillées par le SOC</h2>
            <p className="number">50+</p>
          </div>
          <div className="card wide navy">
            <h2>Un service déployé 14 fois plus vite</h2>
            <p>LAAS-CNRS, audit des charts Helm</p>
            <Bars bars={cases.laas.bars!} />
          </div>
          <a className="card link" href="https://moncv.kreativacademy.com" target="_blank" rel="noopener noreferrer">
            <h2>MonCV</h2>
            <p>Mon application en ligne, sur un serveur que j&apos;administre moi-même.</p>
            <span className="go">Voir le site</span>
          </a>
          <div className="card green">
            <h2>Certifications</h2>
            <p>Cisco CCNA<br />Cisco CyberOps Associate<br />Fortinet NSE</p>
          </div>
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
          <div className="card panel" aria-live="polite">
            <p className="pitch">{track.pitch}</p>
            <ul className="skills">
              {track.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="actions">
              <a className="button" href={track.cv} download>Télécharger le CV {track.label}</a>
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
          <div className="card">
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
          </div>
        </section>

        <section id="contact" className="card navy contact">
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
