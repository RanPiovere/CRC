package com.example.orderservice;

import org.apache.kafka.clients.producer.ProducerConfig;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.serialization.StringSerializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;
import reactor.kafka.sender.KafkaSender;
import reactor.kafka.sender.SenderOptions;
import reactor.kafka.sender.SenderRecord;

import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/java/orders")
public class OrderController {
    private static final Logger logger = LoggerFactory.getLogger(OrderController.class);

    @Value("${spring.kafka.bootstrap-servers:localhost:9092}")
    private String bootstrapServers;

    private KafkaSender<String, String> sender;

    @PostConstruct
    public void init() {
        Map<String, Object> props = new HashMap<>();
        props.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        props.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
        props.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class);

        SenderOptions<String, String> senderOptions = SenderOptions.create(props);
        sender = KafkaSender.create(senderOptions);
    }

    @PostMapping
    public Mono<Map<String, String>> createOrder(@RequestBody Map<String, Object> request) {
        String orderId = UUID.randomUUID().toString();
        String payload = String.format("{\"id\":\"%s\", \"product\":\"%s\"}", orderId, request.get("productName"));

        SenderRecord<String, String, String> record = SenderRecord.create(
                new ProducerRecord<>("orders.new", orderId, payload), orderId);

        return sender.send(Mono.just(record))
                .next()
                .map(result -> {
                    logger.info("Order {} published to Kafka topic orders.new", orderId);
                    return Map.of("id", orderId, "status", "SENT_TO_KAFKA");
                });
    }

    @PreDestroy
    public void close() {
        if (sender != null) sender.close();
    }
}