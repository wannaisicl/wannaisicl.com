# wannaisicl.com

Corporate website for **Vennex Materials Co., Limited** — a Hong Kong company developing
and promoting new material technology and trading rubber, plastic, composite, decorative
and industrial auxiliary materials through international markets.

Live site: <https://wannaisicl.com/>

---

## Business scope

> R&D and promotion of new material technology; international trade of rubber and plastic
> materials, composite materials, decorative materials and industrial auxiliary materials;
> product testing consultation; brand planning and supporting supply chain services.

The mobile management application (Google Play / Apple App Store) is a first-class part of
the business model and covers every one of the eight business lines.

## Company

| | |
|---|---|
| Company | Vennex Materials Co., Limited |
| Office | Rm 03G 15/F CARNIVAL COML BLDG 18 JAVA RD, North Point, HK |
| Website | wannaisicl.com |
| Business support | support@wannaisicl.com |
| Key accounts | chelongchao@wannaisicl.com |

## Structure

```
/
├── index.html          Home
├── services.html       Eight business lines + mobile management app
├── culture.html        Mission, vision, values, milestones, compliance
├── news.html           Filterable company news with pagination
├── contact.html        Contact details, enquiry form, office map
├── privacy.html        Privacy Policy (18 sections, regional law tables)
├── terms.html          Terms of Service (18 sections, Hong Kong governing law)
├── 404.html            Custom not-found page
├── robots.txt
├── sitemap.xml
├── .htaccess           HTTPS redirect, canonical homepage, gzip, cache headers
├── app-ads.txt         Empty — no authorised advertising sellers yet
├── css/
│   └── style.css       The single stylesheet for the whole site
├── js/
│   └── main.js         The single script for the whole site
└── images/
    ├── sprite.svg      Icon + mascot sprite (24 icons, 14 mascots)
    ├── hero.png, app-*.png, app-phone.png, news-*.png, map.png, og-cover.png
```

## Architecture notes

- **No frameworks, no build step, no third-party libraries.** Pure HTML5, CSS3 and
  vanilla JavaScript.
- **Everything shared is defined exactly once**: styles live only in `css/style.css`,
  behaviour only in `js/main.js`, the header and footer are injected at runtime, and all
  icons and mascots come from `images/sprite.svg`. Content pages contain markup only.
- **SEO** — every page ships a static fallback `<title>`, description, canonical, OpenGraph
  and Twitter card; `js/main.js` holds one authoritative SEO configuration for all seven
  routes and injects `Organization` JSON-LD.
- **Motion** — twelve reusable animation utility classes (`.reveal`, `.fade-up`,
  `.stagger`, …) driven by one `IntersectionObserver`. `prefers-reduced-motion` and
  `scripting: none` are both honoured.
- **Accessibility** — one `<h1>` per page, semantic landmarks, labelled form controls,
  visible focus rings, `aria-*` on interactive components.

## Local preview

Any static server works; the site needs no server-side logic.

```powershell
node -e "const h=require('http'),f=require('fs'),p=require('path');h.createServer((q,s)=>{let u=q.url.split('?')[0];if(u==='/')u='/index.html';const t=p.join(process.cwd(),u);f.exists(t)&&f.statSync(t).isFile()?(s.end(f.readFileSync(t))):(s.statusCode=404,s.end('404'))}).listen(8080)"
```

Then open <http://127.0.0.1:8080/>.

## Deployment

- The homepage is served at `/` — `/index.html` redirects to `/` (301).
- `.htaccess` applies on Apache-style hosts. **GitHub Pages ignores `.htaccess`**; the
  root `404.html` is used as the error page there instead.
- Bind the custom domain through the GitHub Pages API (`PUT /repos/{owner}/{repo}/pages`
  with `{"cname": "wannaisicl.com", "https_enforced": true}`) rather than committing a
  `CNAME` file, so the domain binding cannot conflict on later pulls.
- Rebuild nothing to deploy — the repository *is* the build.

## Legal

The Privacy Policy and Terms of Service are maintained in `privacy.html` and `terms.html`.
Both cover the website and the mobile applications, the advertising SDKs integrated in the
apps, and the data-protection regimes of the EU/EEA, UK, US states, Brazil, Canada,
Australia, Singapore, Japan, South Korea and India.

---

© Vennex Materials Co., Limited. All rights reserved.
