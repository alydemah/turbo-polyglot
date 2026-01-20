# Build stage
FROM ruby:3.2-alpine AS builder

WORKDIR /app

RUN apk add --no-cache build-base

COPY Gemfile Gemfile.lock* ./
RUN bundle config set --local without 'development test' && \
    bundle install --jobs 4 --retry 3

# Production stage
FROM ruby:3.2-alpine AS runner

WORKDIR /app

ENV PORT=3007
ENV RACK_ENV=production

RUN apk add --no-cache libstdc++

COPY --from=builder /usr/local/bundle /usr/local/bundle
COPY . .

EXPOSE 3007

CMD ["bundle", "exec", "puma", "-p", "3007", "-e", "production"]
