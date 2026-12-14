import { createFileRoute } from "@tanstack/react-router";

const TITLE = "Experience — Vani Narwani";
const DESCRIPTION =
  "Experience, education, achievements and certifications of Vani Narwani, full stack developer from Bhopal.";

export const Route = createFileRoute("/experience")({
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
  component: Experience,
});

const dashedTop = { borderTop: "1px dashed var(--line)" };

const ACHIEVEMENTS: [string, string, string][] = [
  ["AI Agents Intensive", "Google & Kaggle", "2026"],
  ["AI Foundations: How Artificial Intelligence Works", "IBM via Coursera", "2026"],
  ["Python Web Scraping and Automation", "Udemy", "2025"],
  ["Full Stack Web Development", "GeeksforGeeks Skill Up", "2025"],
  ["Deloitte Australia Technology Job Simulation", "Forage", "2025"],
];

function Experience() {
  return (
    <div>
      <div className="pg">
        <h1>/ experience</h1>
        <p>
          A few places where I&rsquo;ve put my development and problem-solving skills to work.
        </p>
      </div>
      <div className="in" style={{ padding: "24px 30px 8px" }}>
        <div className="co">
          <div className="lg">NS</div>
          <div>
            <h3>Netlink Software Group</h3>
            <div className="r">Backend Process Executive Intern</div>
            <ul>
              <li>
                Processed and validated 4,000+ vehicle records per day in an AI-enabled production
                workflow.
              </li>
              <li>
                Used rule-based validation and exception handling to identify incomplete or
                inconsistent records.
              </li>
              <li>
                Escalated unreadable and incomplete records through structured workflows.
              </li>
              <li>Helped maintain data integrity for downstream AI processing.</li>
            </ul>
            <p className="note">Received a Certificate of Recognition.</p>
          </div>
          <div className="d">
            July 2026 – November 2026
            <br />
            Bhopal
          </div>
        </div>
        <div className="co">
          <div className="lg">IN</div>
          <div>
            <h3>Innobimb Infotech</h3>
            <div className="r">Full Stack Developer Intern</div>
            <ul>
              <li>
                Built six full-stack application modules with backend services and responsive
                React interfaces.
              </li>
              <li>
                Developed REST APIs using Node.js and Express.js, with input validation and error
                handling.
              </li>
              <li>
                Implemented OAuth and JWT authentication for session management and access
                control.
              </li>
              <li>Designed PostgreSQL schemas and worked on SQL queries.</li>
              <li>Collaborated through Git, pull requests, and code reviews.</li>
            </ul>
          </div>
          <div className="d">
            December 2024 – February 2025
            <br />
            Remote
          </div>
        </div>
      </div>
      <section className="sec hl">
        <h2 style={dashedTop}>/ education</h2>
        <div className="in">
          <div className="row">
            <div>
              <strong>Bachelor of Computer Applications (BCA)</strong>
              <br />
              Barkatullah University, Bhopal
            </div>
            <small>2024 – 2027</small>
          </div>
        </div>
      </section>
      <section className="sec hl" id="achievements">
        <h2 style={dashedTop}>/ achievements &amp; certifications</h2>
        <div className="in">
          {ACHIEVEMENTS.map(([name, by, year]) => (
            <div className="row" key={name}>
              <div>
                <strong>{name}</strong>
                <br />
                {by}
              </div>
              <small>{year}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
