import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "About — Vani Narwani";
const DESCRIPTION =
  "About Vani Narwani: a full-stack developer who builds web apps and AI projects, from database to design.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

function About() {
  return (
    <div>
      <div className="pg">
        <h1>About</h1>
        <p>From database to design, I build the whole thing.</p>
      </div>
      <div className="in ab-t">
        <Link to="/" className="back">
          &larr; Back home
        </Link>
        <p>
          A <span className="hl-g">full-stack developer</span> who builds web apps and{" "}
          <span className="hl-g">AI projects</span>.
        </p>
        <p>
          I enjoy understanding how the pieces of a product connect: the database behind a screen,
          the API under a button, and the small details that make an interface feel easy.
          I&rsquo;m particularly interested in <b>full-stack engineering</b>,{" "}
          <b>backend systems</b>, and <b>databases</b>.
        </p>
        <p>
          Before this, I worked as a Full Stack Developer Intern at Innobimb Infotech, where I
          built six application modules, and at Netlink Software Group, validating large volumes
          of vehicle data in an AI-enabled production workflow.
        </p>
        <p>
          I like <b>learning, trying new tools</b>, and figuring things out along the way.
          There&rsquo;s always something more to understand, and I guess that&rsquo;s what keeps
          this fun.
        </p>
        <div className="pills">
          <span className="pill p1">Full-stack</span>
          <span className="pill p2">Backend</span>
          <span className="pill p3">AI</span>
          <span className="pill p4">Curious</span>
        </div>
      </div>
    </div>
  );
}
