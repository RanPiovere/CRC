package com.example.notification;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Flux;
import java.time.Duration;
@Component
public class NotificationService implements CommandLineRunner {
    private static final Logger logger = LoggerFactory.getLogger(NotificationService.class);
    @Override
    public void run(String... args) throws Exception {
        logger.info("Starting Notification Service simulation...");
        Flux<String> processedOrders = Flux.just("Order-1 - PROCESSED", "Order-2 - PROCESSED")
                .delayElements(Duration.ofSeconds(3));
        processedOrders.subscribe(order -> 
                logger.info("NOTIFY USER: {} is ready!", order));
    }
}