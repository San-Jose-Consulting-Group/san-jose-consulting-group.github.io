# SJCG Website Editing Guide

This folder contains the full website.

## Files

- `index.html` controls the page content, sections, links, and form fields.
- `styles.css` controls the colors, spacing, layout, mobile design, and visual styling.
- `script.js` controls the mobile menu and the client application email draft.
- `assets/sjcg-hero.png` is the main hero image.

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

### Change the application email

Open `script.js` and change:

```js
const clubEmail = "sjconsultinggroup@sjsu.edu";
```

### Add official client logos

Put logo image files inside the `assets` folder, then replace the logo cards in `index.html` with image tags.

Example:

```html
<img src="assets/company-logo.png" alt="Company name logo" />
```

## How to publish after edits

If using Netlify Drop:

1. Save all changes.
2. Go to https://app.netlify.com/drop
3. Drag the full `sjcg-website` folder into the page.
4. Netlify will create a live URL.

If the site is already published on Netlify, upload the updated folder again or connect the site to GitHub for ongoing collaboration.
