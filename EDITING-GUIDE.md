# SJCG Website Editing Guide

This folder contains the full website.

## Files

- `index.html` controls the page content, sections, links, and form fields.
- `styles.css` controls the colors, spacing, layout, mobile design, and visual styling.
- `script.js` controls the mobile menu and the client application email draft.
- `assets/sjcg-hero.jpg` is the main hero image.
- `assets/favicon.svg` is the browser tab icon.
- `assets/logos/` holds official client logo files.

## How to preview

Open `index.html` in a web browser.

## Common edits

### Change text

Open `index.html`, find the section text, edit it, then save.

### Change colors or layout

Open `styles.css`. The main brand colors are at the top under `:root`.

### Change social links

Search in `index.html` for:

- `instagram.com`
- `linkedin.com`
- `linktr.ee`

Replace the URLs as needed.

### Change the club email

The address appears in three places. Update all three:

1. `script.js` — `const clubEmail = "sjsuconsulting@gmail.com";`
2. `index.html` — the client application paragraph
3. `index.html` — the footer

### Add a client logo

Client cards live in the `.logo-wall` block in `index.html`. There are two kinds:

**With an official logo file** — the client sent us their logo:

```html
<article class="logo-card">
  <span>Featured client</span>
  <div class="logo-tile">
    <img class="logo-img" src="assets/logos/company.svg" alt="Company name logo" loading="lazy" />
  </div>
  <small>Company Name</small>
</article>
```

**Without one yet** — sets the name in our own type:

```html
<article class="logo-card">
  <span>Featured client</span>
  <p class="logo-wordmark">Company Name</p>
</article>
```

To upgrade a card, drop the file into `assets/logos/` and swap the `<p>` for a
`.logo-tile` block.

**If the logo is square or close to square, add `is-square`:**
`<img class="logo-img is-square" ...>`. Without it a square mark reads as half the
size of a wide wordmark sitting next to it.

**Do not re-create a company's logo in CSS or redraw it by hand.** An approximation
looks worse than plain text and misrepresents their brand. Ask the client for their
logo file — that request is also how you get permission to display it. Some companies
(NVIDIA is one) require written permission before their logo goes on your site at all;
check before adding a large company.

The white `.logo-tile` exists so logo files with transparent backgrounds and files
flattened onto white both land the same way. Don't remove it — without it, any
white-background logo shows as a white rectangle on the tinted card.

Wide logos are capped at 58px tall, square ones at 76px, both at the tile width, so
any reasonable file works. SVG is best; otherwise export a PNG around 320–400px on its
long edge and keep it under ~50 KB.

The wall is a centred flex row, so it takes any number of clients — a row that doesn't
fill centres itself instead of leaving a gap. Three per row on desktop, two on tablet,
one on phone.

### Add the recruitment timeline back

The analyst recruitment timeline was removed because there were no official dates.
To restore it, recover the `.timeline-strip` block and its CSS from git history:

```bash
git show c93eca6:index.html
```

Copy the block back into the Workshops section, and include the year in each date.

### Replace the hero image

Keep it under ~200 KB. A 1600px-wide JPEG at quality 80–85 is the right target — the
original was a 1.8 MB PNG, which was most of the page's total weight. Update the
`width` and `height` attributes on the `<img>` in `index.html` to match the new file.

## Before publishing — check these

- The site is designed to work at every width. After any layout change, check it at
  phone width (~375px), tablet (~800px), and desktop (~1280px). The nav switches to a
  menu button below 1050px.
- The social share preview (`og:image`, `og:url`) uses relative paths. Once the site
  has a final domain, change those to full `https://` URLs in the `<head>` or link
  previews on LinkedIn and iMessage will not show an image.

## How to publish after edits

The site deploys itself. Push to `main` and GitHub Actions rebuilds it within about
a minute — there is no folder to drag anywhere and no build step to run.

```
git add -A
git commit -m "Describe what you changed"
git push
```

Watch the run under the repo's **Actions** tab. A green check means it is live.

### First-time setup (one time, per repo)

A repo **owner or admin** must set **Settings → Pages → Build and deployment →
Source** to **"GitHub Actions"**. Nothing deploys until that is set.

On a repo owned by a personal account, only that account holder can do this —
collaborators cannot, because personal repos have no admin role to grant. In a GitHub
organization, any member with the Admin role can.

### If the site moves to a new address

Three lines in `index.html` hardcode the site's own URL (`og:url`, `og:image`,
`twitter:image`). They control the preview card shown when the link is shared on
LinkedIn, Instagram, or iMessage. Relative paths do **not** work in these tags, so
they cannot be made portable — they must be updated together:

```
sed -i -E 's#(content=")https://[a-z0-9.-]+\.github\.io[^"]*#\1https://your-new-address#g' index.html
```

Check the result with:

```
grep -nE 'og:url|og:image"|twitter:image' index.html
```
