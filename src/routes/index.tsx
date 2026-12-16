import { createFileRoute, Link } from "@tanstack/react-router";

const BANNER_URL = "/media/cover.jpg";

import { Heatmap } from "@/components/site/Heatmap";
import { IdCard } from "@/components/site/IdCard";
import { TechStack } from "@/components/site/TechStack";

const TITLE = "Vani Narwani — Full Stack Developer";

const DESCRIPTION =
  "Vani Narwani is a Full-Stack Developer building modern web applications, scalable backend systems, and AI-powered products.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const dashedTop = { borderTop: "1px dashed var(--line)" };

const ABOUT_CSS = `
.abt{padding:24px 30px 38px}
.abt p{margin:0 0 18px;max-width:64ch;font-size:17.5px;line-height:1.75;color:var(--mut)}
.abt p:last-child{margin-bottom:0}
@media (max-width:640px){.abt{padding:20px 20px 32px}.abt p{font-size:16.5px}}
`;

function Index() {
  return (
    <div>
      <style>{ABOUT_CSS}</style>

      <div className="banner">
        <img
          alt="Soft pink evening primrose flowers in the dusk"
          src={BANNER_URL}
          width={735}
          height={245}
          fetchPriority="high"
        />
      </div>

      <div className="prof hero">
        <div className="hero-txt">
          <h1>
            <span className="u">
              Hi, I&rsquo;m Vani.
              <svg
                viewBox="0 0 300 10"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 6 C 40 1, 80 9, 120 5 S 200 2, 240 6 S 285 7, 298 4"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="sub" style={{ maxWidth: "50ch" }}>
            I'm a Full-Stack Developer interested in building reliable software, designing backend systems, and solving real-world problems. I work across frontend, APIs, databases, and AI integrations, with a growing focus on system design and scalable application architecture.
           </p>

        </div>

        <IdCard />
      </div>

      <section id="about">
        <div className="pg">
          <h1>About</h1>
          <p>A little about what I build and how I approach engineering.</p>
        </div>

        <div className="abt">
          <p>
            I'm a Full-Stack Developer who enjoys working across the entire
            product lifecycle, from designing interfaces and developing APIs
            to structuring databases and building the systems behind an
            application.
          </p>

          <p>
            I'm particularly interested in{" "}
<b>backend engineering, system architecture, and scalable applications</b>.
           
          </p>

          <p>
            From personal projects to internship experience, I enjoy taking
            ideas beyond prototypes and developing applications that solve
            practical problems.
          </p>

          <p>
            <Link to="/about">Read more about me &rarr;</Link>
          </p>
        </div>
      </section>

      <section className="sec hl" id="contact">
        <h2 style={dashedTop}>Contact</h2>
        <div className="in">
          <div className="cl">
            <a
              href="https://github.com/VaniNarwani23"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/vani-narwani-50a239274/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://x.com/VaniCodes"
              target="_blank"
              rel="noopener noreferrer"
            >
              X
            </a>

            <a href="mailto:vaninarwani@gmail.com">Email</a>
            <Link to="/resume">Resume</Link>
          </div>
        </div>
      </section>

      <section className="sec hl" id="featured">
        <h2 style={dashedTop}>
          Projects <Link to="/projects">View all</Link>
        </h2>

        <div className="in">
          <Link className="pr" style={{ display: "block" }} to="/projects">
            <div className="top">
              <h3>Charchit</h3>
              <span className="yr">2025</span>
            </div>

            <p className="k">
              QR + NFC customer engagement platform helping local businesses
              connect with their customers.
            </p>

            <div className="tags">
              <span className="t">React.js</span>
              <span className="t">Python</span>
              <span className="t">Flask</span>
              <span className="t">Supabase</span>
            </div>
          </Link>

          <Link
            className="pr"
            style={{ display: "block", marginBottom: 0 }}
            to="/projects"
          >
            <div className="top">
              <h3>Portfoli-ai</h3>
              <span className="yr">2026</span>
            </div>

            <p className="k">
              AI-powered portfolio builder. Selected among the top 1,000 out
              of 10,000+ participants in the OpenAI × Outskill AI Builders
              program.
            </p>

            <div className="tags">
              <span className="t">Next.js</span>
              <span className="t">TypeScript</span>
              <span className="t">AI SDK</span>
              <span className="t">Prisma</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="sec hl" id="stack">
        <h2 style={dashedTop}>Tech Stack</h2>
        <div className="in">
          <TechStack />
        </div>
      </section>

      <section className="sec hl" id="streak">
        <h2 style={dashedTop}>GitHub Activity</h2>
        <div className="in">
          <Heatmap />

          <div className="leg">
            <span>404 contributions in the last year.</span>
            <span>
              Less <i className="l0" />
              <i className="l1" />
              <i className="l2" />
              <i className="l3" />
              <i className="l4" /> More
            </span>
          </div>
        </div>
      </section>

      <figure className="q">
        <p>
          &ldquo;You have a right to perform your duty, but you are not
          entitled to the fruits of your actions.&rdquo;
        </p>
        <cite>&middot; Bhagavad Gita &middot; Karma Yoga</cite>
      </figure>

      <div className="cta hl" style={dashedTop}>
        <h2>Scrolled this far?</h2>
        <p>
          Have an interesting project or opportunity in mind? I'd love to
          hear from you.
        </p>
        <a className="btn" href="mailto:vaninarwani@gmail.com">
          Let's talk!
        </a>
      </div>
    </div>
  );
}