# Build Log — Project Database & Journal

A lightweight Jekyll site for GitHub Pages designed to track your projects, record where each one stands, and publish chronological build-log entries linked directly to the projects they belong to.

## Directory Structure

```text
_config.yml          Site title, tagline, author, and Jekyll settings
_projects/           One Markdown file per project (your project database)
_posts/              Chronological journal entries (YYYY-MM-DD-slug.md)
_templates/          Copy-paste starter templates (excluded from site build)
_layouts/            Page, project, and post layouts
_includes/           Reusable status badges, project cards, and journal items
assets/css/style.css Clean Indie Builder theme (light & dark mode)
assets/js/main.js    Theme toggle + client-side filtering and search
about.md             Your personal story / About page
```

## Quick Start

### 1. Customize your branding
Edit `_config.yml` to change `title`, `tagline`, `description`, `author`, and `github_username`. Edit `about.md` to tell your story.

### 2. Add a project
1. Copy `_templates/project.md` to `_projects/your-project-slug.md` (use lowercase letters and hyphens in the filename).
2. Fill in the front matter:
   - `status`: `idea`, `building`, `launched`, or `paused`
   - `stage`: optional short label like `Concept`, `Prototype`, `MVP`, or `v1.0`
   - `started` / `updated`: `YYYY-MM-DD`
   - `live_url` / `repo_url`: optional links (leave blank if not ready)
3. Write your project notes in Markdown below the front matter.

### 3. Add a journal entry (and link it to a project)
1. Copy `_templates/journal-entry.md` to `_posts/YYYY-MM-DD-entry-slug.md`.
2. To tie the entry to a project, set `project:` to the project's filename slug (for example, `project: your-project-slug` for `_projects/your-project-slug.md`). Leave `project: ""` for general reflections.
3. Linked entries automatically appear on the project's detail page and gain a clickable project pill on the Journal page.

### 4. Publish
Commit your changes and push to `main`. GitHub Pages builds and deploys the site automatically with zero extra setup.

