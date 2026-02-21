package com.example.orderservice;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;
import java.util.Map;
import java.util.UUID;
@RestController
@RequestMapping("/api/java/orders")
public class OrderController {
    private static final Logger logger = LoggerFactory.getLogger(OrderController.class);
    @PostMapping
    public Mono<Map<String, String>> createOrder(@RequestBody Map<String, Object> request) {
        String orderId = UUID.randomUUID().toString();
        logger.info("Received new order: {}", request);
        logger.info("Generated Order ID: {}", orderId);
        return Mono.just(Map.of("id", orderId, "status", "RECEIVED"));
    }
}