// package com.example.ecommerce.controller;

// import com.example.ecommerce.model.ElasticsearchProduct;
// import com.example.ecommerce.model.Product;
// import com.example.ecommerce.service.ElasticsearchProductService;
// import com.example.ecommerce.service.ProductService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.data.domain.Page;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/products")
// @CrossOrigin(origins = "http://localhost:3000")
// public class ProductController {

//     @Autowired
//     private ProductService productService;

//     @Autowired
//     private ElasticsearchProductService elasticsearchProductService;

//     // 📦 Fetch products by category
//     @GetMapping("/category/{categoryId}")
//     public Page<Product> getProductsByCategory(
//             @PathVariable Long categoryId,
//             @RequestParam(defaultValue = "0") int page,
//             @RequestParam(defaultValue = "8") int size) {
//         return productService.getProductsByCategory(categoryId, page, size);
//     }

//     // 🔍 Simple search (MySQL)
//     @GetMapping("/search")
//     public List<Product> searchProducts(@RequestParam String keyword) {
//         return productService.searchProducts(keyword);
//     }

//     // 🚀 Full-text search (Elasticsearch)
//     // @GetMapping("/search-elastic")
//     // public List<ElasticsearchProduct> searchProductsElastic(@RequestParam String keyword) {
//     //     return elasticsearchProductService.searchByName(keyword);
//     // }
//     @GetMapping("/search-elastic")
// public List<ElasticsearchProduct> searchProductsElastic(@RequestParam String keyword) {
//     return elasticsearchProductService.searchByName(keyword);
// }

//     // ⚙️ Sync MySQL data → Elasticsearch
//     @PostMapping("/sync-elasticsearch")
//     public String syncToElasticsearch() {
//         List<Product> products = productService.getAllProducts();

//         List<ElasticsearchProduct> esProducts = products.stream().map(p -> {
//             ElasticsearchProduct es = new ElasticsearchProduct();
//             es.setId(p.getId());
//             es.setName(p.getName());
//             // es.setDescription(p.getDescription());
//             es.setPrice(p.getPrice());
//             es.setDiscountedPrice(p.getDiscountedPrice());
//             es.setImageUrl(p.getImageUrl());
//             es.setCategoryId(p.getCategory().getId());
//             return es;
//         }).toList();

//         elasticsearchProductService.reindexAll(esProducts);
//         return "✅ Synced " + esProducts.size() + " products to Elasticsearch!";
//     }
//     @PostMapping("/reindex")
// public String reindexAllProducts() {
//     productService.reindexAllProducts();
//     return "✅ Reindex completed — all products pushed to Elasticsearch!";
// }

// }
package com.example.ecommerce.controller;

import com.example.ecommerce.model.ElasticsearchProduct;
import com.example.ecommerce.model.Product;
import com.example.ecommerce.service.ElasticsearchProductService;
import com.example.ecommerce.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ElasticsearchProductService elasticsearchProductService;

    // 📦 Fetch products by category
    @GetMapping("/category/{categoryId}")
    public Page<Product> getProductsByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "8") int size) {
        return productService.getProductsByCategory(categoryId, page, size);
    }

    // 🔍 Simple search (MySQL)
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String keyword) {
        return productService.searchProducts(keyword);
    }

    // 🚀 Advanced full-text search (Elasticsearch)
    // @GetMapping("/search-elastic")
    // public List<ElasticsearchProduct> searchProductsElastic(@RequestParam String keyword) {
    //     return elasticsearchProductService.advancedSearch(keyword);
    // }
@GetMapping("/search-elastic")
public ResponseEntity<List<Product>> searchProductsElastic(@RequestParam String keyword) {
    System.out.println("🟢 Controller received search query: " + keyword);

    // 1️⃣ Use advanced search that handles both name + numeric logic
    List<ElasticsearchProduct> elasticResults = elasticsearchProductService.advancedSearch(keyword);

    // 2️⃣ Extract IDs
    List<Long> ids = elasticResults.stream().map(ElasticsearchProduct::getId).toList();

    // 3️⃣ Fetch detailed products from MySQL
    List<Product> matchedProducts = productRepository.findAllById(ids);

    return ResponseEntity.ok(matchedProducts);
}


    // ⚙️ Sync MySQL → Elasticsearch
    @PostMapping("/sync-elasticsearch")
    public String syncToElasticsearch() {
        List<Product> products = productService.getAllProducts();

        List<ElasticsearchProduct> esProducts = products.stream().map(p -> {
            ElasticsearchProduct es = new ElasticsearchProduct();
            es.setId(p.getId());
            es.setName(p.getName());
            es.setPrice(p.getPrice());
            es.setDiscountedPrice(p.getDiscountedPrice());
            es.setImageUrl(p.getImageUrl());
            es.setCategoryId(p.getCategory().getId());
            return es;
        }).toList();

        elasticsearchProductService.reindexAll(esProducts);
        return "✅ Synced " + esProducts.size() + " products to Elasticsearch!";
    }

    // 🔄 Reindex all (manual trigger)
    @PostMapping("/reindex")
    public String reindexAllProducts() {
        productService.reindexAllProducts();
        return "✅ Reindex completed — all products pushed to Elasticsearch!";
    }

    // 📋 Get all products (from MySQL)
// 📋 Get all products (from MySQL)
@GetMapping("/all")
public ResponseEntity<Page<Product>> getAllProducts(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "8") int size) {

    Pageable pageable = PageRequest.of(page, size);
    Page<Product> products = productRepository.findAll(pageable);
    return ResponseEntity.ok(products);
}



}
