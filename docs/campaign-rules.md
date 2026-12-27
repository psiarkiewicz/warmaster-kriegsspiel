# Campaign Rules — Source of Truth

The living, authoritative rules specification is co-designed and edited by **Pawel & Willis** in Google Docs:

- **Google Doc:** [Warmaster Revolution — Kriegsspiel Campaign Rules (v1.1)](https://docs.google.com/document/d/150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo/edit)
- **Drive File ID:** `150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo`
- **Parent Folder (`Warmaster`):** `1kdSqKnibHxuJmGHjow8UtADxjZd-Ji72`

## Syncing With the Google Doc (via `gdrive` CLI)

```bash
# Export current rules to inspect locally
gdrive readonly export 150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo /tmp/wmr-rules.md --format md

# Check open comments from Pawel & Willis
gdrive readonly list-comments 150Iwu-vpOu6gkXnGjwq54Qd_3jRJHXvuQvSt4eVTIEo --json
```

When the rules stabilize at a milestone, export a clean Markdown snapshot into `docs/` (or keep iterating in the Google Doc as the primary source of truth).
