import { createFileRoute, Link } from "@tanstack/react-router";

import banner from "@/assets/banner.jpg.asset.json";
import { Heatmap } from "@/components/site/Heatmap";
import { IdCard } from "@/components/site/IdCard";
import { TechStack } from "@/components/site/TechStack";

const TITLE = "Vani Narwani — Full Stack Developer";
const DESCRIPTION =
  "Vani Narwani is a full-stack developer in Bhopal building web applications where thoughtful design meets clean, scalable code.";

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
          src={banner.url}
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
          <p className="sub">
            Full-stack developer in Bhopal. I build web applications where thoughtful design meets
            clean, scalable code. I enjoy turning ideas into working products, exploring new
            technologies, and figuring out how things work behind the scenes. Currently exploring
            new opportunities to build, learn, and contribute.
          </p>
        </div>
        <IdCard />
      </div>

      <section className="sec" id="about">
        <h2 className="ab">About</h2>
        <div className="in ab-t">
          <p>I&rsquo;m currently pursuing my BCA at Barkatullah University, Bhopal.</p>
          <p>
            I enjoy working across the stack, from designing database schemas and building APIs to
            creating interfaces that are intuitive and easy to use.
          </p>
          <p>
            Previously, I worked as a Full Stack Developer Intern at Innobimb Infotech, where I
            built six application modules. I also worked at Netlink Software Group, processing and
            validating large volumes of vehicle data in an AI-enabled production workflow.
          </p>
          <p>
            I&rsquo;m particularly interested in full-stack engineering, backend systems,
            databases, and building products that solve practical problems.
          </p>
        </div>
      </section>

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
          &ldquo;You have the right to perform your actions, but never to the fruits of your
          actions.
          <br />
          Never consider yourself to be the cause of the results of your activities, nor be
          attached to inaction.&rdquo;
        </p>
        <cite>&mdash; Bhagavad Gita 2.47</cite>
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
