# Use an official OpenJDK runtime as a base image
# FROM openjdk:17-jdk-slim
FROM eclipse-temurin:17-jdk-jammy

# Set working directory
WORKDIR /app

# Copy the jar file into the container
COPY target/*.jar app.jar

# Expose port (default Spring Boot port)
EXPOSE 8081

# Command to run the jar
ENTRYPOINT ["java", "-jar", "app.jar"]
