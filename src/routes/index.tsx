import { createFileRoute, Link } from "@tanstack/react-router";

const BANNER_URL = "/media/cover.jpg";
import { Heatmap } from "@/components/site/Heatmap";
import { IdCard } from "@/components/site/IdCard";
import { TechStack } from "@/components/site/TechStack";

const TITLE = "Vani Narwani — Full Stack Developer";
const DESCRIPTION =
  "Vani Narwani is a full-stack developer building web applications where thoughtful design meets clean, scalable code.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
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

function Index() {
  return (
    <div>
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
              Hi, I&rsquo;m Vani
              <svg viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M2 6 C 40 1, 80 9, 120 5 S 200 2, 240 6 S 285 7, 298 4"
                  fill="none"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="sub">Full-stack developer &mdash; I build cool things, from database to design &#10024;</p>
          <Link
            to="/about"
            style={{ display: "inline-block", marginTop: 16, fontSize: 15, color: "var(--mut)" }}
          >
            More about me &rarr;
          </Link>
        </div>
        <IdCard />
      </div>

      <section className="sec hl" id="contact">
        <h2 style={dashedTop}>Contact</h2>
        <div className="in">
          <div className="cl">
            <a href="https://github.com/VaniNarwani23" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/vani-narwani-50a239274/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="https://x.com/VaniCodes" target="_blank" rel="noopener noreferrer">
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
            <p className="k">QR + NFC customer engagement platform for local businesses in India.</p>
            <div className="tags">
              <span className="t">React.js</span>
              <span className="t">Python</span>
              <span className="t">Flask</span>
              <span className="t">Supabase</span>
            </div>
          </Link>
          <Link className="pr" style={{ display: "block", marginBottom: 0 }} to="/projects">
            <div className="top">
              <h3>Portfoli-ai</h3>
              <span className="yr">2026</span>
            </div>
            <p className="k">
              AI-powered portfolio builder. Selected among the top 1,000 of 10,000+ in the OpenAI
              &times; Outskill AI Builders Hackathon.
            </p>
            <div className="tags">
              <span className="t">Next.js</span>
              <span className="t">TypeScript</span>
              <span className="t">tRPC</span>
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
          &ldquo;You have a right to perform your duty, but you are not entitled to the fruits of
          your actions.&rdquo;
        </p>
        <cite>&middot; Bhagavad Gita &middot; Karma Yoga</cite>
      </figure>

      <div className="cta hl" style={dashedTop}>
        <h2>Scrolled this far?</h2>
        <p>If something I&rsquo;ve built caught your attention, I&rsquo;d love to hear from you.</p>
        <a className="btn" href="mailto:vaninarwani@gmail.com">
          Let&rsquo;s talk!
        </a>
      </div>
    </div>
  );
}