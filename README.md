# TENSOR Lab website

A React and Vite website for TENSOR Lab. Pages use hash-based routes so they can be opened directly on GitHub Pages without server-side routing.

## Development

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to check the site. Preview a production build with `npm run preview`.

## Add lab content

- Edit the page copy in `src/pages/`, including contact details in `Contact.jsx` and opportunities in `Join.jsx`.
- Add research projects to `src/data/projects.json` with `title`, `description`, and optional `url`.
- Add team members to `src/data/team.json` with `name`, `role`, optional `image`, and optional `url`. Image paths are relative to `public/`, for example `images/person.jpg`.
- Add publications to `src/data/publications.json` with `title`, `authors`, `year`, optional `venue`, and optional `url`. The publications table searches titles, authors, venues, and years.
- Put images, publication files, and other documents in the corresponding directories under `public/`. For a link to a local file in a data entry, include the deployed base path (for example, `/repository-name/publications/paper.pdf` for a GitHub Pages project site).
- The header, homepage, footer, and favicon use `public/images/TENSOR logo.svg`.
- Update the news and software pages as material becomes available.
- Use `ExternalLink` from `src/components/ExternalLink.jsx` for content links; links to other websites open in a new tab, while same-origin links stay in the current tab.

Research areas, team members, selected publications, and contact details were adapted from the prior Northwestern site. Review them for accuracy and add any missing information before sharing the site.

## Deploy to GitHub Pages

Push this project to GitHub and select **Settings → Pages → Build and deployment → GitHub Actions**. The workflow deploys pushes to `main` and can also be run manually. Change the branch in `.github/workflows/deploy.yml` if your default branch differs.

The workflow sets Vite's base path automatically for a standard `owner.github.io/repository-name/` project site or an `owner.github.io` user/organization site. For a different deployment path, set `VITE_BASE_PATH` (including leading and trailing slashes) when building, for example `VITE_BASE_PATH=/lab/ npm run build`.
