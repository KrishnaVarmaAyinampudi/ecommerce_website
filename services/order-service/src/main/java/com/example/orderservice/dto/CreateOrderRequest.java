package com.example.orderservice.dto;

import java.util.List;

public class CreateOrderRequest {
    private String customerName;
    private List<Item> items;

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public List<Item> getItems() { return items; }
    public void setItems(List<Item> items) { this.items = items; }

    public static class Item {
        public Long productId;
        public String name;
        public double price;
        public int quantity;
    }
}
