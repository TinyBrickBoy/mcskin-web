FROM golang:1.24-alpine AS build
WORKDIR /src
COPY go.mod ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags="-s -w" -o /mcskin-web ./cmd/mcskin-web

FROM alpine:3.21
RUN apk add --no-cache ca-certificates
COPY --from=build /mcskin-web /usr/local/bin/mcskin-web
RUN adduser -D -u 1000 app
USER app
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s CMD wget -qO- http://localhost:3000/ || exit 1
ENTRYPOINT ["mcskin-web"]
