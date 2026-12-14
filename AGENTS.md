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

## Jornada ATIVA architecture
- Keep the public ecosystem on a single anchored page; administration uses the same page and modal forms to preserve the requested workflow.
- Store each domain in its own Cloud table, optional public attributes in `details`, and personal contacts exclusively in `member_contacts` to enforce privacy through RLS.
- Authorize mutations with `user_roles` in server functions and RLS; never grant administration automatically to ordinary new accounts. The explicitly designated initial administrator receives the role through an Auth lifecycle trigger only after email confirmation.
- Compute overview totals and automatic indicators in security-invoker SQL functions; event result values are keyed by indicator ID to avoid duplicate accounting.
- Store image paths in private Cloud storage and resolve signed URLs when loading, because public buckets are blocked by workspace policy.
- Demo administration uses a component-owned cloned public snapshot; every demo save, delete, reorder and image selection stays in memory, never invoking Cloud writes or exposing private contacts. Exiting or reloading discards it.
