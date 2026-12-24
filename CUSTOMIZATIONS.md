# Our customizations on top of PaperMod

`themes/paper-mod` is an unmodified submodule (pinned at `2ede2cd`, 2026-12-20). Never edit files in there.
Add a line here whenever you add or change something below.

## 1. Replaces a theme file (check these after a theme update)

| Ours | Why |
|---|---|
| `layouts/_partials/header.html` | One-row header: links and switches on the right, menu button below 600px. Keeps the ids `#menu` and `#theme-toggle` for the theme's footer script. Drops theme options we don't use: logo icon, search shortcut, external-link icons, `disableThemeToggle`, `disableLangToggle`, `displayFullLangName` |
| `layouts/_shortcodes/video.html` | Same name as a theme shortcode, different parameters: autoplay while visible, gallery tiles |
| `layouts/home.html` | Homepage; takes precedence over the theme's `list.html` there. Shows the theme's `index_profile.html`, then our sections |

`layouts/_partials/extend_head.html` also has a theme twin, but that one is an empty hook meant to be filled. It loads our scripts, only on pages that use them.

## 2. Leans on the theme's CSS (can shift after a theme update)

Files in `assets/css/extended/` are appended to the theme's stylesheet on every page.

| Ours | Theme names it relies on |
|---|---|
| `colors.css` | Colour variables (`--theme`, `--entry`, `--primary`, …), `.list` |
| `fonts.css` | `.logo`, `.post-title`, `.entry-header`, `.home-info`, `.profile_inner`, `.page-header` |
| `header.css` | `.header-nav`, `.logo`, `.logo-switches`, `.theme-toggle`, `.menu` |
| `publications.css` | `.main .profile`, `.md-content`; also styles the homepage sections |
| `lightbox.css` | `.md-content`, and outranks the theme's `img[width][height]` rule; also styles gallery and reel |
| `assets/css/scadsai.css` | Outranks the same `img[width][height]` rule for the logos |

Theme partials we call: `index_profile.html` (homepage), `head.html` and `svg.html` (NeurIPS pages).

## 3. Independent of the theme's templates

| Feature | Files |
|---|---|
| Publications | `data/publications.yaml`, `layouts/_partials/publication*.html`, `layouts/_partials/home/publications.html`, `layouts/_shortcodes/publications.html`, `assets/js/publications.js` |
| Recent posts on the homepage | `layouts/_partials/home/posts.html`, `params.homeRecentPosts` |
| Photos, gallery, reel, lightbox, video | `layouts/_shortcodes/{photo,gallery,reel,video}.html`, `assets/js/{lightbox,video-autoplay}.js` |
| NeurIPS pages | `data/nips.yaml`, `content/nips/`, `layouts/nips/`, `layouts/_partials/nips-page.html` |
| ScaDS.AI style (own interpretation of the scads.ai look) | `assets/css/scadsai.css`, `static/assets/scadsai/` |
| Shortlinks | `data/shortlinks.yaml`, `content/go/`, `layouts/go/` |
| Birthday tool | `layouts/_shortcodes/birthday_processor.html`, `assets/js/birthday_processor.js`, `assets/css/extended/tools.css` |
| Script loader | `layouts/_partials/script.html` |
| Fonts | `static/fonts/` |
| Texts (EN/DE) | `i18n/`, merged with the theme's; no shared keys |

## Updating the theme

```sh
old=$(git -C themes/paper-mod rev-parse HEAD)
git submodule update --remote themes/paper-mod

# Did the theme change anything we replace?
git -C themes/paper-mod diff $old HEAD -- layouts/_partials/header.html layouts/list.html layouts/_shortcodes/video.html

# Any new file names that clash with ours?
comm -12 <(cd layouts && find . -type f | sort) <(cd themes/paper-mod/layouts && find . -type f | sort)
```

Then look at the homepage, `/publications/`, a post with a gallery, and `/nips/`, on desktop and phone width.
