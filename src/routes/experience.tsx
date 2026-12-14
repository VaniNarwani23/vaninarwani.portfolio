import { createFileRoute } from "@tanstack/react-router";

const TITLE = "Experience — Vani Narwani";
const DESCRIPTION =
  "Internships, education and achievements of Vani Narwani, full stack developer from Bhopal.";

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

const ACHIEVEMENTS: [string, string][] = [
  ["AI Agents Intensive · Google and Kaggle", "2026"],
  ["AI Foundations: How Artificial Intelligence Works · IBM via Coursera", "2026"],
  ["Python Web Scraping and Automation · Udemy", "2025"],
  ["Full Stack Web Development · GeeksforGeeks Skill Up", "2025"],
  ["Deloitte Australia Technology Job Simulation · Forage", "2025"],
];

function Experience() {
  return (
    <div>
      <div className="pg">
        <h1>Experience</h1>
        <p>Internships, education and achievements.</p>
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
                Kept data clean with rule-based validation and exception handling, flagging issues
                before they reached downstream systems.
              </li>
              <li>
                Escalated incomplete and unreadable records to the right teams through structured
                workflows.
              </li>
              <li>
                Supported data integrity for downstream AI processing. Received a Certificate of
                Recognition.
              </li>
            </ul>
          </div>
          <div className="d">
            Jul 2026 – Nov 2026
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
                Delivered six production-ready full-stack modules with backend API services and
                responsive React interfaces.
              </li>
              <li>
                Built RESTful APIs with Node.js and Express.js, including input validation, error
                handling and structured logging.
              </li>
              <li>
                Implemented OAuth and JWT authentication to protect sessions and control access.
              </li>
              <li>
                Designed PostgreSQL schemas and optimised SQL queries. Worked through code reviews
                and Git pull requests.
              </li>
            </ul>
          </div>
          <div className="d">
            Dec 2024 – Feb 2025
            <br />
            Remote
          </div>
        </div>
      </div>
      <section className="sec hl">
        <h2 style={dashedTop}>Education</h2>
        <div className="in">
          <div className="row">
            <div>
              <strong>Bachelor of Computer Applications</strong>
              <br />
              Barkatullah University, Bhopal
            </div>
            <small>2024 – 2027</small>
          </div>
        </div>
      </section>
      <section className="sec hl" id="achievements">
        <h2 style={dashedTop}>Achievements</h2>
        <div className="in">
          {ACHIEVEMENTS.map(([name, year]) => (
            <div className="row" key={name}>
              <div>{name}</div>
              <small>{year}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
