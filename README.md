# nmduonggg.github.io

Personal website of Duong M. Nguyen, built with [Quarto](https://quarto.org).
Layout and styles follow [suihangke.github.io](https://github.com/suihangke/suihangke.github.io)
(`style_transfer` branch).

## Editing this site

| What | Where |
|------|-------|
| All homepage content (bio, news, publications, experience, education) | `index.qmd` |
| Publication preview images | `images/publications/` (any size; scaled to fit) |
| Profile photo / favicon | `images/prof_pic.jpg`, `images/logo.png` |
| CV | `files/CV_DuongNguyen.pdf` (also served at `/cv/`) |
| Colors, fonts, layout tweaks | `custom.css` |
| Template styles (keep unchanged to make upstream updates easy) | `styles.css` |
| Site title, metadata, old-URL redirects | `_quarto.yml`, front matter of `index.qmd` |

To add a news item, copy one `<li>` in the News list. To add a paper, copy a
`<div class="showcase-item ...">` block in Publications (comments at the top of
`index.qmd` explain the details).

## Preview locally

```bash
quarto preview      # live preview
quarto render       # build into docs/
```

## Deploy

Pushing to `main` runs `.github/workflows/publish.yml`, which renders the site
and deploys it to GitHub Pages. One-time setup: repo **Settings -> Pages ->
Build and deployment -> Source: GitHub Actions**.

## Updating from the upstream template

`styles.css` is a verbatim copy of the upstream file, so new upstream styles can
be copied over it directly; site-specific overrides stay in `custom.css`.
