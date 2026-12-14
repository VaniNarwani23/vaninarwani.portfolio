import { createFileRoute } from "@tanstack/react-router";

import resumePdf from "@/assets/Vani_Narwani_Resume.pdf.asset.json";
import page1 from "@/assets/resume-1.png.asset.json";
import page2 from "@/assets/resume-2.png.asset.json";

const TITLE = "Resume — Vani Narwani";
const DESCRIPTION = "View the resume of Vani Narwani, full stack developer, or download the PDF.";

export const Route = createFileRoute("/resume")({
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
  component: Resume,
});

function Resume() {
  return (
    <div>
      <div className="pg">
        <h1>Resume</h1>
        <p>View it here or download the PDF.</p>
      </div>
      <div className="in" style={{ padding: "24px 30px" }}>
        <div className="rs">
          <a className="btn dl-link" href={resumePdf.url} download="Vani_Narwani_Resume.pdf">
            Download resume (PDF)
          </a>
        </div>
        <div className="pv">
          <img
            alt="Resume of Vani Narwani, page 1"
            src={page1.url}
            width={745}
            height={1053}
            fetchPriority="high"
          />
        </div>
        <div className="pv">
          <img
            alt="Resume of Vani Narwani, page 2"
            src={page2.url}
            width={745}
            height={1053}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
