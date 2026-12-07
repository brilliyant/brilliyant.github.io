# Portfolio

Personal portfolio website showcasing selected projects, experiments, and technical interests.

This site is intended as a simple and lightweight presentation of my work, focusing on clarity, practicality, and maintainable structure.

## 🔗 Live Website
https://brilliyant.github.io

## 🧠 Purpose
- Share personal projects and experiments
- Provide a central place to reference my work
- Keep the site fast, simple, and easy to maintain

## 🛠 Tech Stack
- HTML
- CSS (Tailwind via CDN)
- JavaScript

## 📁 Structure
diff
Copy code
index.html
assets/
  css/
  js/
  images/
vbnet
Copy code

## 📝 Notes
- This is a static website hosted using GitHub Pages
- The layout and structure were created with the help of AI tools and manually refined
- Content and project selection reflect my personal learning and development focus

## 📫 Contact
Feel free to reach out via GitHub if you’d like to discuss projects or collaboration.

## Cash & Log privacy policy

The dedicated page is `cash-and-log/privacy-policy/index.html`, with page-specific CSS and theme JavaScript in the same directory. Its expected public URL is https://brilliyant.github.io/cash-and-log/privacy-policy/.

The page contains a static HTML rendering of `assets/cash-and-log-privacy-policy.md`. The Markdown front matter supplies metadata; it does not require Jekyll. The full legal text, links, contact details and update date are included in HTML and remain readable with JavaScript disabled. The page uses the portfolio's Poppins typography, color values and `portfolio-theme` preference without changing the portfolio itself. No packages or build step are required.

When updating the policy, update the Markdown source and its HTML rendering together. Preserve every heading, paragraph, list item and link, including the attribution. Keep the visible date and its `datetime` value consistent with the source, and update the table of contents and heading IDs if sections change.

To preview, serve the repository root with a local static HTTP server and open `/cash-and-log/privacy-policy/`.

Deployment must publish the repository root for that directory to map to the expected URL. The empty `.nojekyll` file disables GitHub Pages' automatic Jekyll processing, as described in [GitHub's documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site#creating-your-site). This preserves the site's plain HTML approach and prevents the Markdown source's matching `permalink` from competing with the HTML page. Keep `.nojekyll` in the publishing root.

The repository has no checked-in Pages workflow or custom-domain file. In GitHub **Settings → Pages**, verify the existing publishing source; if using branch publishing, select `main` and `/ (root)`. If an external workflow is used, publish the static files directly and include the new directory and `.nojekyll` in its artifact. The remote Pages settings could not be inspected with the available GitHub connection. No remote settings were changed, and no commit, push or deployment was performed.
