package com.example.ecommerce.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import lombok.Data;

@Data
@Document(indexName = "products")
public class ElasticsearchProduct {
    @Id
    private Long id;
    private String name;
    private Double price;
    private Double discountedPrice;
    private String imageUrl;
    private Long categoryId;
}
