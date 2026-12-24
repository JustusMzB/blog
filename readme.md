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
The theme in `themes/paper-mod` is an unmodified submodule: never edit files in there.
Everything of our own lives outside it and is listed in [CUSTOMIZATIONS.md](CUSTOMIZATIONS.md), including how to update the theme.
