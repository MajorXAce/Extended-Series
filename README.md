# Extended Series

A public roadmap, mod directory and compatibility guide for Majorxace’s Helldivers 2 mods. Majorxace is the sole creator and uses AI assistants for development. Plans can change as testing continues.

Open [the roadmap](docs/index.html) in a browser. The three pages also work offline. Expanding a feature uses the browser’s built-in disclosure controls. JavaScript adds audience filters.

## Updating the site

1. Edit [roadmap.json](roadmap.json). Write for players and mod authors. Update `updated` using YYYY-MM-DD when public information changes.
2. Run `node build.mjs` from the repository root with Node.js 20 or newer. No dependencies need installing.
3. Run `node build.mjs --check` to verify the generated pages and their local references.
4. Open `docs/index.html`, review all three pages and check the mobile layout. Review changes to both the JSON and generated pages before committing.

## Roadmap entries

Give each item in `phases[].items[]` a unique `id` such as `ewc-dedicated-slot`. Start with a lowercase letter and use lowercase letters, digits and single hyphens between words. Keep the same ID when the title, phase or status changes. Give a separate milestone its own ID and never recycle a retired ID. The mod directory reuses the original item. Compatibility notes are separate.

Include only features approved for announcement. Keep unannounced ideas and their assets out of this repository, including drafts and comments. Describe the outcome for players or mod authors. Fold small changes into the owning mod's update unless they warrant a separate milestone. Choose status based on the feature itself. Finishing research or writing a test plan does not mean the feature is in testing.

## Content guide

- Write in the first person singular for development updates and address players directly. State when an idea is still exploratory.
- Each phase has a stable display label, a title, a short description and a list of items. Set `active` to true for a current phase. The array order determines display order.
- Each item needs a title, short summary, expanded details, status, icon filename and audience. Use `Players` or `Modders`. The All filter shows both.
- Roadmap statuses are Testing, Planned, Exploring and Released. Reserve Released for publicly available versions. Compatibility notes can also use Known issue and Limited. Include the version and scope of a test whenever they affect the claim.
- Add `"links": {"nexus": null, "github": null}` to include an item in the mod directory. Leave each destination null until its public page exists. Use HTTPS project links on nexusmods.com or github.com without tracking parameters. A pending destination displays plain text.
- Keep compatibility notes under `compatibility`. They use the same title, icon, summary, status and details fields.
- Use `team.svg` for multiplayer roadmap items and compatibility entries, including 8PM and Complex Operations.
- Keep source art outside the website. Place reviewed, web-ready icons in `docs/assets/`. Use lowercase filenames. The blue accent comes from the series’ stratagem artwork.

## Layout and publication

[build.mjs](build.mjs) generates the page structure and escapes display text. Edit [styles.css](docs/styles.css) for presentation and [roadmap.js](docs/roadmap.js) for audience filtering. Changes to those files need no rebuild. Keep relative links so a project subdirectory works.

The static site lives in `docs/`. For GitHub Pages, the intended source is the `main` branch and `/docs` folder. The build only writes local files. The whole repository should be safe to share, including the JSON, tools and history. Keep private plans, test logs, personal paths and unpublished links out of it.
