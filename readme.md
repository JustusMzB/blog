# My Blog/Website
This is the Repo for my current Blog/Website.
It is currently hosted at [justusmzb.tech](https://justusmzb.tech) and [justusmzb.de](https://justusmzb.de), using an S3 Bucket and Cloudfront Distribution.
The Website is built using [Hugo](https://gohugo.io/), a static site generator, and the [PaperMod-Theme](https://github.com/adityatelange/hugo-PaperMod).

## How to run the Website locally
1. Clone the Repo with its theme: `git clone --recurse-submodules …`
2. Install Hugo (0.158 or newer)
3. Run `hugo server -D` in the root directory of the Repo

## How to deploy the Website
1. Clone the Repo
2. Install Hugo
3. Configure your S3-Bucket and Cloudfront Distribution on AWS and in hugo.yaml
4. Make sure you have aws-cli configured with valid credentials
5. Build into a fresh directory and deploy from there, so no stale files are uploaded:
   `hugo --gc --minify --cleanDestinationDir -d /tmp/site && hugo deploy --target aws-s3-de -d /tmp/site --dryRun` (then again without `--dryRun`)

## Structure
The theme in `themes/paper-mod` is an unmodified submodule: never edit files in there. Everything of our own lives outside it:

| Path | What |
|---|---|
| `layouts/home.html`, `layouts/_partials/home/` | Homepage: theme profile block, then publications and recent posts |
| `layouts/_partials/header.html` | The only theme template we override (one-row header with a phone menu) |
| `layouts/_partials/extend_head.html` | Theme hook: loads scripts only on the pages that need them |
| `layouts/nips/`, `layouts/go/` | Standalone NeurIPS pages and shortlink redirects |
| `layouts/_shortcodes/` | `photo`, `gallery`, `reel`, `video`, `publications`, `birthday_processor` |
| `assets/css/extended/` | Our CSS, appended to the theme's bundle on every page |
| `assets/css/scadsai.css`, `static/assets/scadsai/` | ScaDS.AI style (own interpretation of the scads.ai look), used by the NeurIPS pages |
| `assets/js/` | Scripts, loaded per page |
| `data/` | Publications, NeurIPS projects, shortlinks |

After updating the theme (`git submodule update --remote themes/paper-mod`), compare `header.html` with the theme's version.
