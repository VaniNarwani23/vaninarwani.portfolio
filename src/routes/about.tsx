
import { createFileRoute, Link } from "@tanstack/react-router";

const TITLE = "About — Vani Narwani";

const DESCRIPTION =
  "Get to know Vani Narwani, a Full-Stack Developer interested in backend engineering, system architecture, AI-powered applications, and building real-world software.";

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
        <p>A little more about me, my work, and what I'm building.</p>
      </div>

      <div className="in ab-t">
        <Link to="/" className="back">
          &larr; Back home
        </Link>

        <p>
          Hey, I'm <span className="hl-g">Vani</span> — a Full-Stack Developer
          from Bhopal, India who enjoys turning ideas into working software. I'm
          interested in the intersection of engineering, design, and
          technology, especially building products that solve practical,
          real-world problems.
        </p>

        <p>
          I enjoy working across the stack, from creating intuitive user
          interfaces to developing backend services, designing database
          structures, and integrating APIs. I'm particularly interested in
          backend engineering, system architecture, database design, and
          building scalable applications. I enjoy understanding complex
          problems and turning ideas into reliable, maintainable software.
        </p>

        <p>
          My professional experience includes working as a{" "}
          <b>Full-Stack Developer Intern at Innobimb Infotech</b>, where I
          developed six application modules using React, Node.js, Express,
          REST APIs, and PostgreSQL. I also worked with{" "}
          <b>Netlink Software Group</b> in an AI-enabled production workflow,
          contributing to vehicle-data validation and working with large
          volumes of structured data.
        </p>

        <p>
          Outside of internships, I spend a lot of time building independent
          projects. <b>Charchit</b> is a QR + NFC customer engagement platform
          designed to help local businesses improve customer interactions.
          I'm also building <b>Portfoli-ai</b>, an AI-powered portfolio builder
          that explores how AI can simplify turning a resume into a
          professional online presence.
        </p>

        <p>
          My toolkit includes JavaScript, TypeScript, React, Next.js, Node.js,
          Express, Python, PostgreSQL, and Supabase. I've also been exploring{" "}
          <b>AI integrations, LLM APIs, and modern application architecture</b>,
          constantly experimenting with new tools and approaches to build
          better software.
        </p>

        <p>
          I believe good engineering is about more than making features work.
          It's about understanding the problem, choosing the right tools,
          writing maintainable code, and creating products that are reliable,
          efficient, and genuinely useful.
        </p>

        <p>
          I'm currently exploring new technologies, strengthening my
          foundations in Full-Stack Development, and looking for opportunities
          to work with people who enjoy building meaningful products.
        </p>

        <p style={{ marginTop: 26 }}>
          <b>Currently open to:</b> Full-Stack Developer roles, Software
          Developer opportunities, internships, and freelance projects.
        </p>

        <p>
          I'm always interested in opportunities to build meaningful software,
          learn from engineering teams, and contribute to real-world products.
          If you have an interesting opportunity, feel free to{" "}
          <a href="mailto:vaninarwani@gmail.com">get in touch</a>.
        </p>
      </div>
    </div>
  );
}
