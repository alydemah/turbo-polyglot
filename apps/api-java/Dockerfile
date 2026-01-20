# Build stage
FROM maven:3.9-eclipse-temurin-21-alpine AS builder

WORKDIR /app

# Copy pom and download dependencies
COPY pom.xml ./
RUN mvn dependency:go-offline -B

# Copy source and build
COPY src ./src
RUN mvn package -DskipTests -B

# Production stage
FROM eclipse-temurin:21-jre-alpine AS runner

WORKDIR /app

ENV PORT=3004

COPY --from=builder /app/target/*.jar app.jar

EXPOSE 3004

CMD ["java", "-jar", "app.jar"]
