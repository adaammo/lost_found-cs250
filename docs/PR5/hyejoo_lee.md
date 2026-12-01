# Hyejoo Lee

## Risks

| Risk (CTC) | Category | P | Impact | Cost (days) | Exposure |
|---|---|---|---|---|---|
| Given that the inherited Next.js app is built as a static export for GitHub Pages and CI runs 'npm run build' on every pull request, then there is concern that the new '/u/[slug] profile page' will fail to build. | Technical | 0.9 | 2 | 2 | 1.8 |
| Given that the inherited 'reviews' table only has row level security policies for reading and inserting reviews, with no policy for updating or deleting them, then there is concern that the new edit and delete review features will silently do nothing. | Technical | 0.8 | 2 | 2 | 1.6 |

## RMMM
(To be filled after owners are assigned)

## AI Disclosure
I used Claude to draft example CTC centences and sizes. I reviewed and edited them myself.