# Сборка с Maven + JDK 17
FROM maven:3.9.3-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY order-service/pom.xml order-service/
COPY order-processor/pom.xml order-processor/
COPY notification-service/pom.xml notification-service/
RUN mvn dependency:go-offline -B
COPY . .
RUN mvn clean package -DskipTests

# Финальный образ только с JDK
FROM eclipse-temurin:17-jdk
WORKDIR /app
ARG SERVICE_NAME
COPY --from=build /app/${SERVICE_NAME}/target/*.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]