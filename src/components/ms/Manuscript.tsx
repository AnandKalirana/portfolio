import type { ExperienceItem, Project, SkillGroup } from "@/lib/portfolio-data";
import ContactForm from "./ContactForm";
import Motion from "./Motion";

const GITHUB = "https://github.com/AnandKalirana";
const LINKEDIN = "https://www.linkedin.com/in/anand-kalirana-572212310/";
const EMAIL = "anandkaliranajat05@gmail.com";

const MODULES = [
  ["M01", "Internet of Things & Embedded Systems", "Passionate about connecting the physical and digital worlds. I work with microcontrollers like Arduino and ESP32, design sensor networks, and implement protocols such as MQTT and CoAP to build intelligent, responsive IoT systems."],
  ["M02", "Full-Stack Web Development", "I build end-to-end web applications using Next.js, React, Node.js, and Express. From crafting responsive interfaces to architecting backend APIs, I focus on creating software that is both functional and maintainable."],
  ["M03", "Backend Engineering & API Development", "I design RESTful APIs with Express and Node.js, work with relational databases like PostgreSQL and MySQL via Prisma, and build backend systems with an eye on performance and scalability."],
  ["M04", "Cybersecurity & Secure Engineering", "My interest in cybersecurity drives me to understand network security, vulnerability assessment, and threat analysis — and to integrate security best practices into every layer of the systems I build."],
] as const;

const PROFILE = [
  ["Degree", "B.Tech in Internet of Things"],
  ["Institution", "Thakur College of Engg."],
  ["Location", "Mumbai, India"],
  ["Certification", "IIT Bombay (Python, 2025)"],
  ["Focus", "Hardware, Web & Security"],
  ["Status", "Open to Internships"],
] as const;

const EXPLORING = ["Embedded Security", "Edge AI", "WebSockets", "DevSecOps"];

function ThemeButton() {
  return (
    <button className="tbtn" type="button" data-theme-toggle aria-pressed="false">
      <span data-theme-label>After hours</span>
    </button>
  );
}

function ProjectRow({ p, index }: { p: Project; index: number }) {
  return (
    <article className={`proj${index % 2 ? " flip" : ""}`} data-sc-in>
      <div className="shot">
        <i className="tape" />
        <div className="frame">
          {p.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img loading="lazy" src={p.image} alt={`${p.name} screenshot`} width={1200} height={760} />
          ) : null}
        </div>
      </div>
      <div>
        <div className="pno mono">
          <b>Project {p.number}</b>
          <span>—</span>
          <span>{p.category}</span>
        </div>
        <h3>{p.name}</h3>
        <p className="desc">{p.description}</p>
        {p.note && <span className="hand note">{p.note}</span>}
        {p.outcome && (
          <p className="out">
            <b>Outcome</b> {p.outcome}
          </p>
        )}
        <dl className="spec">
          <div>
            <dt>Stack</dt>
            <dd className="m">{p.tech.join(" · ")}</dd>
          </div>
          {p.tags.length > 0 && (
            <div>
              <dt>Notes</dt>
              <dd className="m">{p.tags.join(" · ")}</dd>
            </div>
          )}
        </dl>
        <div className="row">
          {p.github && (
            <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">
              View on GitHub →
            </a>
          )}
          {p.demo && (
            <a className="btn solid" href={p.demo} target="_blank" rel="noopener noreferrer">
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function LogEntry({ e, entry }: { e: ExperienceItem; entry: number }) {
  const hasCert = e.certText || e.certUrl || e.certImage;
  return (
    <li>
      <div className="when">
        <b>Entry {String(entry).padStart(2, "0")}</b>
        {e.period}
      </div>
      <div>
        <h3>{e.role}</h3>
        <div className="org">{e.org}</div>
        <p className="d">{e.description}</p>
        <div className="tags">
          {e.category && <span className="hot">{e.category}</span>}
          {e.type && <span>{e.type}</span>}
        </div>
        {hasCert && (
          <div className="cert">
            {e.certText}
            {e.certUrl && (
              <>
                {e.certText ? " · " : ""}
                <a href={e.certUrl} target="_blank" rel="noopener noreferrer">
                  {e.certUrl.replace(/^https?:\/\//, "")}
                </a>
              </>
            )}
            {e.certImage && (
              <button className="cthumb" type="button" data-cert aria-label={`View the ${e.org} certificate`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" src={e.certImage} alt={`${e.org} certificate`} width={380} height={269} />
                <span className="mono">View certificate</span>
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

export default function Manuscript({
  projects,
  experiences,
  skillGroups,
  portraitSrc,
  resumeHref,
}: {
  projects: Project[];
  experiences: ExperienceItem[];
  skillGroups: SkillGroup[];
  portraitSrc: string;
  resumeHref: string;
}) {
  const panSpan = (projects.length + 1) * 1.1;
  return (
    <div className="ms">
      {/* Apply a saved dark choice before first paint */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var m=localStorage.getItem('ms-theme');var n=m==='dark'||(m!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?1:0;var r=document.documentElement;r.style.setProperty('--night',n);r.style.colorScheme=n?'dark':'light'}catch(e){}`,
        }}
      />
      <span data-sc-progress aria-hidden="true" />

      <div className="bar" id="bar">
        <div className="bar-row">
          <a className="who" href="#top">
            <span className="mark">AK</span>Anand Kalirana
          </a>
          <div className="bar-act">
            <a className="tbtn" href={resumeHref} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
            <ThemeButton />
          </div>
        </div>
        <nav className="chips" aria-label="Chapters">
          {[["prologue", "Prologue"], ["about", "About"], ["projects", "Projects"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]].map(([id, label]) => (
            <a key={id} href={`#${id}`} data-s={id}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <aside className="rail" id="top">
        <a className="who" href="#top">
          <span className="mark">AK</span>Anand Kalirana
        </a>
        <nav aria-label="Contents">
          <div className="mono" style={{ color: "var(--ink-2)", marginBottom: ".8rem" }}>
            Contents
          </div>
          <ol className="toc">
            {[["prologue", "—", "Prologue"], ["about", "I", "About Me"], ["projects", "II", "Projects"], ["experience", "III", "Experience"], ["skills", "IV", "Technical Skills"], ["contact", "V", "Get In Touch"]].map(([id, n, label]) => (
              <li key={id}>
                <a href={`#${id}`} data-s={id}>
                  <b>{n}</b>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="rail-act">
          <a className="btn solid" href={resumeHref} target="_blank" rel="noopener noreferrer">
            Resume ↓
          </a>
          <ThemeButton />
        </div>
      </aside>

      <main>
        <section id="prologue" data-sc-act="flow">
          <div className="hero-stage" data-sc-stage>
            <div className="page">
              <div className="hero">
                <div data-sc-parallax="-0.05">
                  <div className="typed">
                    <span>Anand Kalirana</span>
                    <span>Full-Stack Developer · Security-minded</span>
                  </div>
                  <h1>
                    Full-stack apps for real problems, built with{" "}
                    <span className="ul">
                      security
                      <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                        <path pathLength={1} d="M2 8 C60 2,120 11,180 5 S270 8,298 4" />
                      </svg>
                    </span>{" "}
                    in mind.
                  </h1>
                  <p className="lede">
                    I build full-stack web applications for real people, from a rent tracker for my father to a campus marketplace. My B.Tech in IoT and my cybersecurity internship shape how I think about security from the first line of code.
                  </p>
                  <div className="row">
                    <a className="btn solid" href={GITHUB} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />
                      </svg>
                      View GitHub Profile
                    </a>
                    <a className="btn" href={resumeHref} target="_blank" rel="noopener noreferrer">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16" />
                      </svg>
                      Download Resume
                    </a>
                  </div>
                  <div className="status mono">
                    <span className="dot" aria-hidden="true" />
                    Status: Open to Internships
                  </div>
                </div>
                <div className="plx" data-sc-parallax="-0.16">
                  <figure className="photo">
                    <i className="tape a" />
                    <i className="tape b" />
                    <div className="frame">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={portraitSrc} alt="Portrait of Anand Kalirana" width={640} height={800} />
                      <figcaption>
                        <span>Fig. 1 · Anand</span>
                        <span>Mumbai</span>
                      </figcaption>
                    </div>
                  </figure>
                  <div className="hn" data-sc-cue="0.1 1 0.2 0">
                    <span className="hand">p.s. I like problems with real people in them.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" data-sc-act="flow">
          <div className="page pad">
            <div className="chap mono" data-sc-in>
              <b>Chapter I</b>
              <i />
              <span>About Me</span>
            </div>
            <div className="sec-head">
              <h2 data-sc-in>
                Engineering ideas into <em>real-world solutions.</em>
              </h2>
            </div>
            <div className="about">
              <ol className="mods" data-sc-stagger="90">
                {MODULES.map(([code, title, text]) => (
                  <li key={code}>
                    <span className="mono">{code}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <aside className="case" aria-label="Profile" data-sc-in>
                <h3>
                  <span>profile.cfg</span>
                  <span>6 fields</span>
                </h3>
                <dl>
                  {PROFILE.map(([k, val]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
                <div className="explore">
                  <span className="mono">Currently Exploring</span>
                  <div className="redacts">
                    {EXPLORING.map((x, i) => (
                      <span key={x} className="redact" style={{ "--d": (0.34 + i * 0.03).toFixed(2) } as React.CSSProperties}>
                        {x}
                      </span>
                    ))}
                  </div>
                  <p className="hint">Declassified as you read.</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="projects" data-sc-act="flow" data-pan-span={panSpan.toFixed(1)}>
          <div className="pan-stage" data-sc-stage>
            <div className="pan-rail">
              <div className="pcard head">
                <div className="chap mono">
                  <b>Chapter II</b>
                  <i />
                  <span>Featured Projects</span>
                </div>
                <div className="sec-head">
                  <h2>
                    Selected work. <em>Real-world thinking.</em>
                  </h2>
                  <p className="aside">A selection of projects where I applied engineering thinking to solve practical problems.</p>
                </div>
                <a className="skip mono" href="#experience">
                  Skip to experience ↓
                </a>
              </div>
              {projects.map((p, i) => (
                <ProjectRow key={p.name} p={p} index={i} />
              ))}
              <div className="pcard tail">
                <p className="mono">End of selected work</p>
                <a className="btn" href="https://github.com/anandkalirana" target="_blank" rel="noopener noreferrer">
                  View All Projects →
                </a>
              </div>
            </div>
            <div className="pen" aria-hidden="true">
              <b />
            </div>
          </div>
        </section>

        <section id="experience" data-sc-act="flow">
          <div className="page pad">
            <div className="chap mono" data-sc-in>
              <b>Chapter III</b>
              <i />
              <span>Experience</span>
            </div>
            <div className="sec-head">
              <h2 data-sc-in>
                Learning. Building. <em>Growing.</em>
              </h2>
              <p className="aside" data-sc-in>
                Hands-on experience through internships, research and real-world problem solving. Each experience has shaped how I approach engineering challenges.
              </p>
            </div>
            <ol className="log" data-sc-stagger="110">
              {experiences.map((e, i) => (
                <LogEntry key={`${e.org}-${e.role}`} e={e} entry={experiences.length - i} />
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" data-sc-act="flow">
          <div className="page pad">
            <div className="chap mono" data-sc-in>
              <b>Chapter IV</b>
              <i />
              <span>Technical Skills</span>
            </div>
            <div className="sec-head">
              <h2 data-sc-in>
                The toolkit I use to <em>build &amp; secure.</em>
              </h2>
            </div>
            <div className="idx" data-sc-stagger="120">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <h3>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={g.iconPath} />
                    </svg>
                    {g.title}
                    <small>{g.number}</small>
                  </h3>
                  <ul>
                    {g.skills.map((s) => (
                      <li key={s}>
                        <span>{s}</span>
                        <i />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" data-sc-act="flow">
          <div className="page pad">
            <div className="chap mono" data-sc-in>
              <b>Chapter V</b>
              <i />
              <span>Get In Touch</span>
            </div>
            <div className="sec-head">
              <h2 data-sc-in>
                Have an idea? <em>Let&apos;s connect.</em>
              </h2>
            </div>
            <div className="contact">
              <div data-sc-in>
                <p className="lead">I&apos;m always open to discussing interesting projects, internship opportunities, collaborations, and engineering challenges.</p>
                <ul className="det">
                  <li>
                    <span className="mono">Email</span>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    <button className="cp" type="button" data-copy={EMAIL}>
                      Copy
                    </button>
                  </li>
                  <li>
                    <span className="mono">Phone</span>
                    <a href="tel:+917977426160">+91 7977426160</a>
                    <button className="cp" type="button" data-copy="+91 7977426160">
                      Copy
                    </button>
                  </li>
                  <li>
                    <span className="mono">Location</span>
                    <span className="v">Mumbai, India</span>
                    <span />
                  </li>
                  <li>
                    <span className="mono">GitHub</span>
                    <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                      github.com/AnandKalirana
                    </a>
                    <span />
                  </li>
                  <li>
                    <span className="mono">LinkedIn</span>
                    <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/anand-kalirana
                    </a>
                    <span />
                  </li>
                </ul>
                <div className="toastl" id="toast" role="status" aria-live="polite" />
              </div>
              <div>
                <div className="ticket" id="ticket">
                  <span className="mono">Admit one · Open to internships</span>
                  <div className="big">
                    Mumbai, India
                    <br />
                    Say hello.
                  </div>
                  <span className="mono">Reply time: usually within a day or two</span>
                  <div className="cut">
                    <span className="mono">
                      anandkaliranajat05
                      <br />
                      @gmail.com
                    </span>
                    <span className="stamp">Received</span>
                  </div>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <dialog className="lb" id="lb" aria-label="Certificate">
        <button className="tbtn x" type="button" id="lbx">
          Close
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img id="lbi" alt="" />
      </dialog>

      <footer>
        <div className="page">
          <div className="l">
            <span className="mark">AK</span>
            <div>
              <div style={{ fontSize: ".95rem" }}>© 2026 Anand Kalirana. All rights reserved.</div>
              <small>Concept, content and direction are mine. I built the page with Claude (Anthropic) and the scroll-craft library.</small>
            </div>
          </div>
          <div className="r">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="#top">↑ Back to top</a>
          </div>
        </div>
      </footer>

      <Motion />
    </div>
  );
}
