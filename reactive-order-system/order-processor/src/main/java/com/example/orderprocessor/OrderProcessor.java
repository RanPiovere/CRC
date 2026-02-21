package com.example.orderprocessor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Flux;
import java.time.Duration;
@Component
public class OrderProcessor implements CommandLineRunner {
    private static final Logger logger = LoggerFactory.getLogger(OrderProcessor.class);
    @Override
    public void run(String... args) throws Exception {
        logger.info("Starting Order Processor simulation...");
        Flux<String> mockOrders = Flux.just("Order-1", "Order-2", "Order-3")
                .delayElements(Duration.ofSeconds(2));
        mockOrders
                .map(order -> {
                    logger.info("Processing {}", order);
                    return order + " - PROCESSED";
                })
                .subscribe(result -> logger.info("Result: {}", result));
    }
}