# Build stage
FROM golang:1.21-alpine AS builder

WORKDIR /app

# Install dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy source and build
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -a -installsuffix cgo -o server ./cmd/server

# Production stage
FROM alpine:3.19 AS runner

WORKDIR /app

RUN apk --no-cache add ca-certificates

ENV PORT=3001

COPY --from=builder /app/server .

EXPOSE 3001

CMD ["./server"]
