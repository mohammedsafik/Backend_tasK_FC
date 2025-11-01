package com.example.ecommerce.service;

import com.example.ecommerce.model.Product;
import com.example.ecommerce.model.ElasticsearchProduct;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ElasticsearchProductService elasticsearchProductService;

    // 🛒 Get products by category with pagination
    public Page<Product> getProductsByCategory(Long categoryId, int page, int size) {
        return productRepository.findByCategoryId(categoryId, PageRequest.of(page, size));
    }

    // 💾 Save product in MySQL and also index it in Elasticsearch
    public Product saveProduct(Product product) {
        Product savedProduct = productRepository.save(product);

        // ✅ Sync to Elasticsearch
        ElasticsearchProduct esProduct = new ElasticsearchProduct();
        esProduct.setId(savedProduct.getId()); // Long type
        esProduct.setName(savedProduct.getName());
        esProduct.setPrice(savedProduct.getPrice());
        esProduct.setDiscountedPrice(savedProduct.getDiscountedPrice());
        esProduct.setImageUrl(savedProduct.getImageUrl());
        esProduct.setCategoryId(savedProduct.getCategory().getId());

        elasticsearchProductService.save(esProduct);

        return savedProduct;
    }

    // 🔍 Simple keyword-based search (fallback using MySQL)
    public List<Product> searchProducts(String keyword) {
        return productRepository.searchProducts(keyword);
    }

    // 🧩 Get all products (used for Elasticsearch sync endpoint)
    public List<Product> getAllProducts() {
        
        return productRepository.findAll();
    }
    public void reindexAllProducts() {
    List<Product> products = productRepository.findAll();

    List<ElasticsearchProduct> esProducts = products.stream().map(p -> {
        ElasticsearchProduct esProduct = new ElasticsearchProduct();
        esProduct.setId(p.getId()); // ✅ Long type
        esProduct.setName(p.getName());
        esProduct.setPrice(p.getPrice());
        esProduct.setDiscountedPrice(p.getDiscountedPrice());
        esProduct.setImageUrl(p.getImageUrl());
        esProduct.setCategoryId(p.getCategory().getId());
        return esProduct;
    }).toList();

    elasticsearchProductService.reindexAll(esProducts);
}


}
