import type { Metadata } from "next";
import Image from "next/image";
import { Flow } from "../flow";

const EMAIL = "coulibalydavid31@gmail.com";
const SUMMARY = "/Research_Summary_David_Coulibaly.pdf";
const THESIS = "/Memoire_PFE_David_Coulibaly.pdf";
const CODE = "https://github.com/Dave454545/osm-install-scripts";

const title = "David Coulibaly | Research: energy-aware network orchestration";
const description =
  "MSc thesis at LAAS-CNRS: placing and migrating virtualized network functions to use less fossil energy, measured on Grid'5000.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/research" },
  openGraph: { title, description, url: "/research", locale: "en_GB", type: "website", images: ["/david-coulibaly.jpg"] },
};

// Fossil energy per scenario, thesis table 5.7
const results = [
  { label: "Random placement", wh: 29.3 },
  { label: "Green placement", wh: 12.8 },
  { label: "Green placement + migration", wh: 14.0 },
  { label: "NSGA-II optimization", wh: 19.9 },
];

const loop = {
  columns: [
    [["Measure", "power, solar and wind, CPU"]],
    [["Prometheus", "shared telemetry"]],
    [["Decide", "greedy heuristic or NSGA-II"]],
    [["Act", "place or migrate with Open Source MANO"]],
  ] as [string, string][][],
  note: "The loop runs continuously over five Kubernetes clusters, each with its own energy source.",
};

export default function Research() {
  return (
    <div data-track="cloud" lang="en">
      <nav className="top" aria-label="Main navigation">
        <a href="#top" className="brand">David Coulibaly</a>
        <a href="#results">Results</a>
        <a href="#lessons">Lessons</a>
        <a href="#contact">Contact</a>
      </nav>

      <main>
        <section id="top" className="bento">
          <div className="card wide tall intro">
            <h1>Networks that adapt without wasting energy</h1>
            <p>
              I am David Coulibaly, a network and cybersecurity engineer (MSc level, ENSA Khouribga, 2026). For my thesis at
              LAAS-CNRS in Toulouse, I built a system that decides where network functions should run, based on the energy
              available at each site.
            </p>
            <p className="available">Looking for a PhD position, available immediately</p>
            <p className="actions">
              <a className="button" href={SUMMARY}>Read the 2-page summary (PDF)</a>
              <a className="button soft" href={THESIS}>Full thesis (PDF, in French)</a>
            </p>
          </div>
          <div className="card tall photo">
            <Image
              src="/david-coulibaly.jpg"
              alt="Portrait of David Coulibaly, arms crossed, wearing a tie"
              width={1000}
              height={1250}
              sizes="(max-width: 1000px) 50vw, 290px"
              preload
            />
          </div>
          <div className="card green">
            <h2>Fossil energy, compared with random placement</h2>
            <p className="number">−56%</p>
          </div>
          <div className="card blue">
            <h2>Thesis grade, out of 20</h2>
            <p className="number">18</p>
          </div>
        </section>

        <section className="research">
          <h2>The question</h2>
          <article className="card case">
            <header>
              <p className="context">MSc thesis, LAAS-CNRS (SARA team), February to August 2026</p>
              <h3>Can a network follow the sun and the wind?</h3>
              <p className="problem">
                Orchestrators place a service once and ignore where the electricity comes from. When the wind drops, the service
                stays where it is and runs on fossil energy.
              </p>
            </header>
            <div className="case-body">
              <Flow flow={loop} />
              <ul>
                <li>Three modules added to ETSI Open Source MANO v19: energy monitoring, migration, and a Lifecycle Manager patch.</li>
                <li>Migration of Kubernetes network functions from one cluster to another, which this version did not offer.</li>
                <li>Two approaches compared: a greedy heuristic and multi-objective optimization with NSGA-II.</li>
                <li>Experiments on Grid&apos;5000: six physical servers with wattmeters, real solar and wind traces.</li>
              </ul>
            </div>
          </article>
        </section>

        <section id="results" className="research">
          <h2>What I measured</h2>
          <div className="card panel">
            <figure className="bars long">
              <figcaption>Fossil energy used during the experiment, in watt-hours. Lower is better.</figcaption>
              {results.map((r) => (
                <div className="bar" key={r.label}>
                  <span>{r.label}</span>
                  <div>
                    <i className={r.wh === 12.8 ? "after" : ""} style={{ width: `${(r.wh / 29.3) * 100}%` }} />
                  </div>
                  <b>{r.wh.toFixed(1)}</b>
                </div>
              ))}
            </figure>
          </div>
        </section>

        <section id="lessons" className="research">
          <h2>What it taught me</h2>
          <div className="two">
            <div className="card">
              <h3>Adapting has a price</h3>
              <p>
                Adding migration raised fossil energy from <strong>12.8 to 14.0 Wh</strong>, and each move stopped the service for
                about <strong>40 seconds</strong>. A more adaptive network is not always a more efficient one.
              </p>
            </div>
            <div className="card">
              <h3>Late data leads to bad decisions</h3>
              <p>
                Prometheus needed about 30 seconds to report a new service. My controller read <strong>0.1 CPU instead of 3.84</strong>{" "}
                and overloaded the clusters. I now use the declared request until real data arrives.
              </p>
            </div>
            <div className="card">
              <h3>Limits of this work</h3>
              <p>
                Five clusters, simulated energy sources replayed from real traces, and strong sunshine during the tests. Migration
                still has to be tested in less stable conditions.
              </p>
            </div>
            <div className="card">
              <h3>What I want to study next</h3>
              <p>
                The balance between <strong>resilience and energy use</strong> in 5G/6G and Cloud-Edge networks: when is it worth
                adapting, and what does it really cost?
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="card navy contact">
          <h2>Let&apos;s talk about research</h2>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="links">
            <a href={SUMMARY}>Research summary (PDF, 2 pages)</a>
            <a href={THESIS}>MSc thesis (PDF, in French, with an English abstract)</a>
            <a href={CODE}>Install scripts (A. Sabbadin)</a>
            <a href="https://www.linkedin.com/in/daouda-david-coulibaly-401b01242">LinkedIn</a>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" hrefLang="fr">Other projects (in French)</a>
          </p>
        </section>
      </main>
    </div>
  );
}
