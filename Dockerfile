# mcskin-web — statische Website, ausgeliefert über nginx.
# Build:  docker build -t mcskin-web .
# Run:    docker run -p 8080:80 mcskin-web   ->   http://localhost:8080
FROM nginx:1.27-alpine

# Eigene Server-Konfiguration (Caching, 404-Seite, SVG-MIME).
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Statische Inhalte ins Webroot.
COPY index.html docs.html 404.html robots.txt sitemap.xml favicon.svg /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80

# Healthcheck gegen die Startseite.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
