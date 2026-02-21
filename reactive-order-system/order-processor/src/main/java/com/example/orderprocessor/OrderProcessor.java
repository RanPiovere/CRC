package com.example.orderprocessor;

import org.apache.kafka.clients.consumer.ConsumerConfig;
import org.apache.kafka.clients.producer.ProducerConfig;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.serialization.StringDeserializer;
import org.apache.kafka.common.serialization.StringSerializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Mono;
import reactor.kafka.receiver.KafkaReceiver;
import reactor.kafka.receiver.ReceiverOptions;
import reactor.kafka.sender.KafkaSender;
import reactor.kafka.sender.SenderOptions;
import reactor.kafka.sender.SenderRecord;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

@Component
public class OrderProcessor implements CommandLineRunner {
    private static final Logger logger = LoggerFactory.getLogger(OrderProcessor.class);

    @Value("${spring.kafka.bootstrap-servers:localhost:9092}")
    private String bootstrapServers;

    @Override
    public void run(String... args) {
        // Consumer Settings
        Map<String, Object> consumerProps = new HashMap<>();
        consumerProps.put(ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        consumerProps.put(ConsumerConfig.GROUP_ID_CONFIG, "order-processor-group");
        consumerProps.put(ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class);
        consumerProps.put(ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG, StringDeserializer.class);
        consumerProps.put(ConsumerConfig.AUTO_OFFSET_RESET_CONFIG, "earliest");

        ReceiverOptions<String, String> receiverOptions = ReceiverOptions.<String, String>create(consumerProps)
                .subscription(Collections.singleton("orders.new"));

        // Producer Settings
        Map<String, Object> producerProps = new HashMap<>();
        producerProps.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        producerProps.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class);
        producerProps.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class);

        KafkaSender<String, String> sender = KafkaSender.create(SenderOptions.create(producerProps));

        KafkaReceiver.create(receiverOptions)
                .receive()
                .flatMap(receiverRecord -> {
                    String value = receiverRecord.value();
                    logger.info("Received order for processing: {}", value);
                    
                    String processedValue = value.replace("}", ", \"status\":\"PROCESSED\"}");
                    
                    SenderRecord<String, String, String> senderRecord = SenderRecord.create(
                            new ProducerRecord<>("orders.processed", receiverRecord.key(), processedValue), 
                            receiverRecord.key());

                    return sender.send(Mono.just(senderRecord))
                            .doOnNext(r -> {
                                logger.info("Order {} processed and sent to orders.processed", receiverRecord.key());
                                receiverRecord.receiverOffset().acknowledge();
                            });
                })
                .subscribe();
    }
}