# Adarsh Parjane — GitHub Pages portfolio

A responsive orange, black and off-white static portfolio. No packages, backend server, framework installation or build step required. All original project screenshots, photo, and two resume PDFs are preserved.

## Preview locally
Extract the ZIP and open index.html. Alternatively, from the extracted folder run `python -m http.server 8000` and visit http://localhost:8000.

## Publish at https://adarshpj09.github.io/
1. Sign into GitHub as adarshpj09 and create a public repository named exactly `adarshpj09.github.io`. If it already exists, use that repository instead.
2. Extract the ZIP and upload the contents to the repository root (index.html, CSS, JS, assets folder, and the other files). Do not upload only the ZIP or nest everything in a subfolder. Include .nojekyll; if your file picker hides dotfiles, create an empty file named .nojekyll on GitHub.
3. Commit to the main branch.
4. Open Settings → Pages. Under Build and deployment choose Deploy from a branch, main, and / (root). Save.
5. Wait until GitHub Pages reports the site is deployed, then open https://adarshpj09.github.io/. Check the links, images, resume downloads and contact behaviour.

Deploying the GitHub Pages copy does not automatically modify or redirect your existing Netlify website.

## Contact form — works without a backend
The default button opens a prefilled email draft in the visitor's email application. The visitor must send it manually. No message is automatically transmitted to you, and no success confirmation is shown for an unsent draft. The direct email link remains available if no email app is configured.

### Optional direct form submission
1. Create a form in your own Formspree account and configure it to deliver notifications to your email address.
2. Copy the real form endpoint, which has the format `https://formspree.io/f/YOUR_FORM_ID`.
3. In index.html find `data-form-endpoint=""` and replace the empty value with the real endpoint. Save and commit.
4. Once configured, the form button changes to Send message. A submission uses Formspree, displays success only after an accepted server response, and preserves the message if delivery cannot be confirmed.
5. Test a submission on the deployed website and confirm that it reaches your inbox. No endpoint or third-party account has been created for you.

## Editing your portfolio
- index.html: content, project cards, links, SEO metadata and contact form.
- style.css: original design, responsive layouts, colours and themes.
- script.js: original interactions plus the static-host-compatible contact form.
- assets/: all original provided images and resume PDFs.
- robots.txt, sitemap.xml, and metadata now use the GitHub Pages URL.
- Public GitHub integration retrieves data only when requested. API requests may be rate-limited.

## Privacy before publication
The ZIP preserves your original assets, including the phone number on your PDFs and campus-location/device details in the SafeTrack screenshot. Review them before uploading to a public GitHub repository. If necessary, replace the PDFs or screenshot with redacted copies using the same filenames. Never commit secret tokens or private keys.

## References
- GitHub Pages quickstart: https://docs.github.com/en/pages/quickstart
- GitHub Pages publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Formspree HTML forms: https://formspree.io/html/

## V2 update
Single-click 600 ms bidirectional theme rotation, SVG marquee, social icons, navigation and button refinements, and replacement portrait. Contact configuration unchanged.
