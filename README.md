# Junjun Zhang’s academic website

A single-page academic homepage for GitHub Pages. It uses HTML, CSS, and vanilla JavaScript without a build step or runtime dependencies. Abstract disclosures use native HTML. The script opens an abstract when a URL links directly to its ID.

## Preview

From this directory, run `python3 -m http.server 8000 --bind 127.0.0.1` and open <http://127.0.0.1:8000/>. Opening `index.html` directly also works.

## Edit content

- **Biography, interests, teaching, and contact** are in `index.html`. If the affiliation or research fields change, update the page description, Open Graph tags, and Person structured data in the same file.
- **Research** uses one `article.record` per item in `index.html`. Copy the most similar record and edit its title, byline, venue and date, resource links, and optional `details` with an abstract or abstract summary. Keep only applicable fields, use stable section IDs, and point to public publisher or repository records. Published items use `ScholarlyArticle` markup.
- **CV** links to the public Google Drive PDF used on the existing academic website. When replacing it, update both CV links in `index.html` and check access in a signed-out browser.
- **Portrait** is `assets/junjun-zhang.jpg`, shown beside the profile text. To replace it, overwrite that file; the CSS crops it to a 4:5 frame.
- **Teaching statement** can be linked in the Teaching section when a public version is available.
- **Styles** live in `assets/site.css`. Palette and font choices are in the `:root` block.

## Deploy to GitHub Pages

1. Review the page and the public CV. Create a GitHub repository named `USERNAME.github.io` for a personal homepage, or use a project repository for a site under a subpath.
2. Push the **contents of this folder** to the repository root on the `main` branch, including the hidden `.nojekyll` file. Keep the parent workspace and its source PDFs outside the repository.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save. See [GitHub’s publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Open the published URL shown in Settings. Add its absolute URL as a canonical link and an `og:url` tag in the HTML head. Check the page at desktop and mobile widths, open the abstracts using the keyboard, and test the CV download and outbound links.

For Codex updates, open this folder as the workspace and provide the revised CV or public source URL. The standing editing instructions are in `AGENTS.md`.

## Design references

The implementation uses original markup and styles. The references informed the compact profile, readable publication lists, and section navigation.

- [Minimal Light](https://github.com/yaoyao-liu/minimal-light)
- [Pascal Michaillat’s academic website](https://github.com/pmichaillat/hugo-website)
- [Korbinian Moller’s personal website template](https://github.com/korbinianmoller/personal_website_template)
- [Minimal Academic Homepage](https://github.com/Xin-Jiaqi/minimal-academic-homepage), whose repository currently lists no standard open-source license.
