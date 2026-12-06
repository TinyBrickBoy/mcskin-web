package web

import (
	"embed"
	"fmt"
	"html/template"
	"io/fs"
	"log/slog"
	"net/http"
	"time"
)


//go:embed templates/*.html
var templatesFS embed.FS

//go:embed static/*
var staticFS embed.FS

type Endpoint struct {
	Path string
	Desc string
}

type PageData struct {
	SiteURL        string
	APIBase        string
	Year           int
	PreviewPlayers []string
	Endpoints      []Endpoint
}

type Server struct {
	mux  *http.ServeMux
	tmpl *template.Template
	data PageData
}

func New(siteURL, apiBase string) (*Server, error) {
	tmpl, err := template.ParseFS(templatesFS, "templates/*.html")
	if err != nil {
		return nil, fmt.Errorf("parse templates: %w", err)
	}

	s := &Server{
		mux:  http.NewServeMux(),
		tmpl: tmpl,
		data: PageData{
			SiteURL: siteURL,
			APIBase: apiBase,
			Year:    time.Now().Year(),
			PreviewPlayers: []string{
				"Notch", "jeb_", "Dinnerbone", "Dream", "Technoblade",
			},
			Endpoints: []Endpoint{
				{"/face/:player", "Front face with hat overlay"},
				{"/head/:player", "Isometric 3D head"},
				{"/body/:player", "Full body front view"},
				{"/pfp/:player", "3D profile picture"},
				{"/3dpfp/:player", "3D profile picture (large)"},
				{"/skin/:player", "Raw skin texture"},
				{"/health", "API health check"},
			},
		},
	}
	staticSub, err := fs.Sub(staticFS, "static")
	if err != nil {
		return nil, fmt.Errorf("static sub: %w", err)
	}

	s.mux.Handle("GET /static/", http.StripPrefix("/static/", http.FileServer(http.FS(staticSub))))
	s.mux.HandleFunc("GET /favicon.svg", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "image/svg+xml")
		w.Header().Set("Cache-Control", "public, max-age=86400")
		data, _ := fs.ReadFile(staticSub, "favicon.svg")
		w.Write(data)
	})
	s.mux.HandleFunc("GET /og-image.svg", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "image/svg+xml")
		w.Header().Set("Cache-Control", "public, max-age=86400")
		data, _ := fs.ReadFile(staticSub, "og-image.svg")
		w.Write(data)
	})
	s.mux.HandleFunc("GET /robots.txt", s.handleRobots)
	s.mux.HandleFunc("GET /sitemap.xml", s.handleSitemap)
	s.mux.HandleFunc("GET /docs", s.handleDocs)
	s.mux.HandleFunc("GET /{$}", s.handleHome)
	s.mux.HandleFunc("GET /", s.handleNotFound)

	return s, nil
}

func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	s.mux.ServeHTTP(w, r)
}

func (s *Server) render(w http.ResponseWriter, page string, status int) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.WriteHeader(status)
	if err := s.tmpl.ExecuteTemplate(w, "base", s.data); err != nil {
		slog.Error("render template", "page", page, "err", err)
	}
}

func (s *Server) renderPage(w http.ResponseWriter, pageName string, status int) {
	clone, err := s.tmpl.Clone()
	if err != nil {
		slog.Error("clone template", "err", err)
		http.Error(w, "Internal Server Error", 500)
		return
	}

	pageTmpl, err := template.ParseFS(templatesFS, "templates/base.html", "templates/"+pageName+".html")
	if err != nil {
		slog.Error("parse page", "page", pageName, "err", err)
		http.Error(w, "Internal Server Error", 500)
		return
	}
	_ = clone

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.WriteHeader(status)
	if err := pageTmpl.ExecuteTemplate(w, "base", s.data); err != nil {
		slog.Error("render template", "page", pageName, "err", err)
	}
}

func (s *Server) handleHome(w http.ResponseWriter, r *http.Request) {
	s.renderPage(w, "home", http.StatusOK)
}

func (s *Server) handleDocs(w http.ResponseWriter, r *http.Request) {
	s.renderPage(w, "docs", http.StatusOK)
}

func (s *Server) handleNotFound(w http.ResponseWriter, r *http.Request) {
	s.renderPage(w, "404", http.StatusNotFound)
}

func (s *Server) handleRobots(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain")
	fmt.Fprintf(w, "User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n", s.data.SiteURL)
}

func (s *Server) handleSitemap(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/xml")
	fmt.Fprintf(w, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>%s/</loc><priority>1.0</priority></url>
  <url><loc>%s/docs</loc><priority>0.8</priority></url>
</urlset>`, s.data.SiteURL, s.data.SiteURL)
}
