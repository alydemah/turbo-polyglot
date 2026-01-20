# Build stage
FROM eclipse-temurin:21-jdk AS builder

WORKDIR /app

# Install sbt
RUN curl -fL https://github.com/sbt/sbt/releases/download/v1.9.7/sbt-1.9.7.tgz | tar xz -C /usr/local

ENV PATH="/usr/local/sbt/bin:${PATH}"

# Copy project files
COPY build.sbt ./
COPY project ./project

# Download dependencies
RUN sbt update

# Copy source and build
COPY app ./app
COPY conf ./conf
RUN sbt stage

# Production stage
FROM eclipse-temurin:21-jre AS runner

WORKDIR /app

ENV PORT=3005
ENV APPLICATION_SECRET=changeme

COPY --from=builder /app/target/universal/stage ./

EXPOSE 3005

CMD ["bin/api-scala", "-Dplay.http.secret.key=${APPLICATION_SECRET}"]
