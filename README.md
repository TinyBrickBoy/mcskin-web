# mcskin-web

Die Website und API-Dokumentation für die [mcskin](https://github.com/tinybrickboy/mcskin-api) Minecraft Skin- & Avatar-API.

Eine moderne, cleane **statische Website** — reines HTML, CSS und Vanilla JavaScript, **ohne Build-Step und ohne Dependencies**. Passt zur „no dependencies"-Philosophie der API und lässt sich überall hosten (GitHub Pages, Cloudflare Pages, Netlify, Vercel, oder jeder statische Webserver).

## Inhalt

| Datei                  | Beschreibung                                                       |
| ---------------------- | ----------------------------------------------------------------- |
| `index.html`           | Landingpage: Hero, Features, interaktiver Playground, Quickstart  |
| `docs.html`            | Vollständige API-Dokumentation aller Endpoints                    |
| `404.html`             | Not-Found-Seite                                                   |
| `assets/css/style.css` | Design-System (Dark-first, Light-Mode via `prefers-color-scheme`) |
| `assets/js/main.js`    | Playground, Live-Renders, Copy-Buttons, Navigation, Docs-TOC      |
| `assets/og-image.svg`  | Open-Graph-/Social-Preview-Bild                                   |
| `favicon.svg`          | Favicon                                                           |
| `robots.txt`           | Crawler-Regeln                                                    |
| `sitemap.xml`          | Sitemap                                                          |

## Features

- **Interaktiver Playground** – Spielername/UUID eingeben, Größe per Slider wählen und alle Render-Varianten live von `api.mcskin.me` ansehen, inkl. „URL kopieren".
- **SEO out of the box** – Title/Description, Open Graph & Twitter Cards, kanonische URLs, `JSON-LD` (`WebSite`, `WebAPI`, `TechArticle`), `sitemap.xml` und `robots.txt`.
- **Responsiv & barrierearm** – Mobile-Navigation, semantisches Markup, `prefers-color-scheme`.
- **Schnell** – keine externen Requests außer den Skin-Bildern; `preconnect` zur API.

## Lokal ansehen

Da es eine rein statische Seite ist, genügt ein beliebiger statischer Server:

```bash
# Python
python3 -m http.server 5173

# oder Node
npx serve .
```

Danach `http://localhost:5173` öffnen.

## Deployment mit Docker

Die Seite wird über nginx ausgeliefert (siehe `Dockerfile` und `nginx.conf`):

```bash
docker build -t mcskin-web .
docker run -p 3000:3000 mcskin-web
```

Danach `http://localhost:3000` öffnen. Das Image enthält gzip, Security-Header,
Asset-Caching und die eigene 404-Seite. Als rein statische Seite läuft sie
genauso auf GitHub Pages, Cloudflare Pages, Netlify oder Vercel — einfach das
Repo verbinden, kein Build-Command nötig.

## Konfiguration

Die API-Base-URL ist `https://api.mcskin.me`. Zum Ändern (z. B. für eine
Self-Hosted-Instanz) die Konstante `API` in `assets/js/main.js` sowie das
Inline-Skript in `docs.html` anpassen.

## Lizenz

MIT — siehe [LICENSE](./LICENSE).

> mcskin ist ein inoffizielles Community-Projekt und nicht mit Mojang oder Microsoft affiliiert.
