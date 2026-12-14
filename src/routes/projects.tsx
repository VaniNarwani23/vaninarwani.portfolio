import { createFileRoute } from "@tanstack/react-router";

const TITLE = "Projects — Vani Narwani";
const DESCRIPTION =
  "Projects by Vani Narwani: Charchit, a QR + NFC customer engagement platform, and Portfoli-ai, an AI-powered portfolio builder.";

export const Route = createFileRoute("/projects")({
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
  component: Projects,
});

function Projects() {
  return (
    <div>
      <div className="pg">
        <h1>Projects</h1>
        <p>A couple of things I&rsquo;ve been building.</p>
      </div>
      <div className="in" style={{ padding: "24px 30px" }}>
        <article className="pr">
          <div className="top">
            <h3>Charchit</h3>
            <span className="yr">2025</span>
          </div>
          <p className="k">QR + NFC customer engagement platform</p>
          <p>
            A platform for local businesses in India. Customers can scan a QR code or tap an NFC
            standee to leave feedback, visit a business page, contact a shop, or pay through UPI.
          </p>
          <p>
            <b>Customer-facing features</b>
          </p>
          <ul>
            <li>
              Built dynamic QR destinations that let businesses update links without reprinting
              their standees.
            </li>
            <li>
              Developed business profiles and customer feedback workflows for multiple businesses.
            </li>
            <li>
              Integrated AI-assisted review drafting to help customers turn genuine feedback into
              ready-to-post reviews.
            </li>
            <li>Supported QR and NFC-based interactions for different business use cases.</li>
          </ul>
          <p style={{ marginTop: 14 }}>
            <b>Admin dashboard &amp; platform management</b>
          </p>
          <p>
            Built a centralised admin panel for managing Charchit&rsquo;s operations, business
            onboarding, growth, and commerce workflows.
          </p>
          <ul>
            <li>
              <b>Operations:</b> Order pipeline, QR/NFC inventory, shops and access management.
            </li>
            <li>
              <b>Growth:</b> Shop onboarding, growth overview, affiliate partners, associates, and
              storefront management.
            </li>
            <li>
              <b>Commerce:</b> Subscription plans, access entitlements, stand catalogue, and store
              templates.
            </li>
            <li>
              <b>Administration:</b> Platform audit logs for tracking administrative activity.
            </li>
          </ul>
          <div className="tags">
            <span className="t">React.js</span>
            <span className="t">Python</span>
            <span className="t">Flask</span>
            <span className="t">Supabase</span>
            <span className="t">PostgreSQL</span>
          </div>
        </article>
        <article className="pr">
          <div className="top">
            <h3>Portfoli-ai</h3>
            <span className="yr">2026</span>
          </div>
          <p className="k">AI-powered portfolio builder</p>
          <p>
            An AI-powered platform that helps developers create personalised portfolios from their
            professional information. Built independently and selected among the top 1,000
            participants out of 10,000+ in the OpenAI &times; Outskill AI Builders Hackathon.
          </p>
          <ul>
            <li>Built authentication using OAuth 2.0 and role-based access control.</li>
            <li>Developed typed API workflows using tRPC and Prisma.</li>
            <li>Integrated AI-powered job suggestions and interview preparation features.</li>
            <li>
              Explored workflows for turning developer information into personalised portfolio
              content.
            </li>
          </ul>
          <div className="tags">
            <span className="t">Next.js</span>
            <span className="t">TypeScript</span>
            <span className="t">tRPC</span>
            <span className="t">PostgreSQL</span>
            <span className="t">Prisma</span>
            <span className="t">OAuth 2.0</span>
          </div>
        </article>
      </div>
    </div>
  );
}
