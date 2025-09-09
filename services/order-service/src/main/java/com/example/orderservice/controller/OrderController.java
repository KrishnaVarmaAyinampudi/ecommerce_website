package com.example.orderservice.controller;

import com.example.orderservice.dto.CreateOrderRequest;
import com.example.orderservice.model.Order;
import com.example.orderservice.model.OrderItem;
import com.example.orderservice.repository.OrderRepository;
import jakarta.transaction.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {

    private final OrderRepository orderRepository;
    public OrderController(OrderRepository orderRepository) { this.orderRepository = orderRepository; }

    @GetMapping
    public List<Order> all() { return orderRepository.findAll(); }

    @GetMapping("/{id}")
    public Order one(@PathVariable Long id) {
        return orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
    }

    @PostMapping
    @Transactional
    public Order create(@RequestBody CreateOrderRequest req) {
        Order o = new Order();
        o.setCustomerName(req.getCustomerName() == null ? "Guest" : req.getCustomerName());

        BigDecimal total = BigDecimal.ZERO;
        if (req.getItems() != null) {
            for (CreateOrderRequest.Item it : req.getItems()) {
                OrderItem oi = new OrderItem();
                oi.setProductId(it.productId);
                oi.setName(it.name);
                oi.setPrice(BigDecimal.valueOf(it.price));
                oi.setQuantity(it.quantity);
                oi.setOrder(o);
                o.getItems().add(oi);
                total = total.add(BigDecimal.valueOf(it.price).multiply(BigDecimal.valueOf(it.quantity)));
            }
        }
        o.setTotal(total);
        return orderRepository.save(o);
    }
}
