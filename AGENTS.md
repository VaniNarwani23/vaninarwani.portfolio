<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio styling
- The site's look lives in `src/portfolio.css`, ported verbatim from the owner's original HTML file and loaded unlayered after Tailwind; pages use its class names, not Tailwind utilities. Why: the owner asked for the site to look exactly like the original.
- Shared nav, footer, command palette and cursor cat render in `src/routes/__root.tsx`; each page (`/`, `/projects`, `/experience`, `/resume`) is its own route. Why: the original hash views become real, shareable pages.

## Media files
- Pictures, the resume PDF and the cat sound live as real files in `public/media/` and are referenced by `/media/...` paths, not through `.asset.json` pointers. Why: the owner runs the site from a GitHub clone on her own computer, where Lovable asset URLs do not load.
