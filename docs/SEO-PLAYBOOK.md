# SEO Playbook — ranking for "Ganesh Vadlamuri"

Goal: when someone searches **"Ganesh Vadlamuri"** on Google, the first result is this portfolio and the snippet reads as a **cybersecurity / application security expert**.

Everything code-side is already done in `index.html` (title, meta, Open Graph, JSON-LD `Person` + `ProfilePage` + `WebSite` + `BreadcrumbList`, `robots.txt`, `sitemap.xml`, `rel="me"`, OG image). The steps below must be done once from your own browser (they need your Google/GitHub login).

## 1. Google Search Console (the most important step)

1. Open https://search.google.com/search-console → **Add property** → choose **URL prefix**: `https://ganeshvadlamuri.github.io/portfolio/`
2. Verify ownership with the **HTML tag** method: copy the `<meta name="google-site-verification" ...>` tag Google gives you and paste it inside `<head>` of `index.html`, commit and push, then click **Verify**.
3. In Search Console → **Sitemaps** → enter `sitemap.xml` → **Submit**.
4. In **URL Inspection** → paste `https://ganeshvadlamuri.github.io/portfolio/` → **Test live URL** → **Request Indexing**. This is what makes the page show up for your name query quickly (usually 1–7 days).
5. Later: **Performance → Queries** to monitor how "ganesh vadlamuri" and related terms are ranking.

## 2. Bing / others (5 minutes)

- https://www.bing.com/webmasters → add the same URL → submit the sitemap (Bing also powers DuckDuckGo and some Copilot results).

## 3. Entity consistency (helps Google connect the name to "cybersecurity expert")

Keep these profiles aligned with the site wording — *Cybersecurity & Application Security*, Wells Fargo, Charlotte NC:

- **LinkedIn** (`linkedin.com/in/ganeshvadlamuri`): headline → `Application Security Champion | Cybersecurity & DevSecOps | SAST · DAST · SCA · CWE Remediation`; Website field → `https://ganeshvadlamuri.github.io/portfolio/`; add the portfolio as **Featured** link in About.
- **GitHub** (`github.com/ganeshvadlamuri`): profile **Website** field → portfolio URL; bio → `Cybersecurity & Application Security | SAST · DAST · SCA · CWE remediation`.
- **Resume / email signature**: include the portfolio URL under your name.
- Any other place your name appears publicly (talks, blogs, Stack Overflow, X) → same title + portfolio link.

## 4. Backlinks (the strongest ranking signal)

- Add the portfolio link to your **LinkedIn Contact info → Website** and a **Featured** post.
- Add it to your **GitHub profile README**.
- Include it in job applications and recruiter emails.
- Each external page linking to the portfolio with your name strengthens the association.

## 5. Optional but powerful — root domain

Right now the site lives at `https://ganeshvadlamuri.github.io/portfolio/`.
For the strongest name-brand result, create a GitHub repo named **`ganeshvadlamuri.github.io`** (the "user site"):

- Option A (recommended): move the site files there so it is served at `https://ganeshvadlamuri.github.io/` — then update every absolute URL in `index.html` (canonical, `og:url`, JSON-LD `url`/`@id`/`image`, `sitemap.xml`, `robots.txt`, `404.html`, `README.md`) and re-submit the sitemap.
- Option B: keep this repo and put a redirect page at the root repo pointing to `/portfolio/` (Google will treat `/portfolio/` as canonical).

## 6. Rules of thumb

- Do **not** add hidden keyword blocks — Google may penalise hidden text (previous version had one; it was removed for this reason).
- Keep the page fast (it already is: zero JS libraries, one CSS file, one small JS file).
- One `Person` entity + `ProfilePage` markup is now live — matching names/roles across LinkedIn & GitHub is what triggers the Google name-panel/sitelinks.
- Be patient: name queries usually stabilise in 1–4 weeks after indexing.
