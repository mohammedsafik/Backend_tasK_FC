package com.example.ecommerce.service;

import com.example.ecommerce.model.ElasticsearchProduct;
import com.example.ecommerce.repository.ElasticsearchProductRepository;
import co.elastic.clients.elasticsearch._types.SortOrder;
import co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.elasticsearch.client.elc.NativeQuery;
import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.*;
import java.util.stream.Collectors;

@Service
public class ElasticsearchProductService {

    @Autowired
    private ElasticsearchProductRepository repository;

    @Autowired
    private ElasticsearchOperations operations;

    // ✅ Save or update
    public ElasticsearchProduct save(ElasticsearchProduct product) {
        return repository.save(product);
    }

    // ✅ Basic name search
    public List<ElasticsearchProduct> searchByName(String keyword) {
        return repository.searchByName(keyword);
    }


    public List<ElasticsearchProduct> advancedSearch(String keyword) {
        if (keyword == null || keyword.isBlank()) return List.of();

        String lowerKeyword = keyword.toLowerCase().trim();

        // Step 1️⃣ - Extract numeric part and direction
        Pattern numericPattern = Pattern.compile("(under|below|less than|above|over|more than)?\\s*([0-9.,]+)");
        Matcher matcher = numericPattern.matcher(lowerKeyword);

        Double numericValue = null;
        boolean isUnder = false;
        boolean isAbove = false;

        if (matcher.find()) {
            numericValue = parseDoubleSafe(matcher.group(2));
            String prefix = matcher.group(1);
            if (prefix != null) {
                if (prefix.contains("under") || prefix.contains("below") || prefix.contains("less")) isUnder = true;
                if (prefix.contains("above") || prefix.contains("over") || prefix.contains("more")) isAbove = true;
            }
        }

        // Step 2️⃣ - Clean keyword for text-based search
        String cleanedText = lowerKeyword.replaceAll(
                "(under|below|above|over|less|more|than|price|rs|rupees|₹|[0-9.,])", ""
        ).trim();

        if (cleanedText.isBlank()) cleanedText = lowerKeyword;

        final String textPart = cleanedText; // effectively final

        // Step 3️⃣ - Elasticsearch text-based query
        var boolQuery = QueryBuilders.bool(b -> b
                .should(s -> s.match(m -> m.field("name").query(textPart).fuzziness("AUTO").boost(2.0f)))
                // .should(s -> s.match(m -> m.field("description").query(textPart).fuzziness("AUTO").boost(1.0f)))
        );

        System.out.println("Extracted numeric value: " + numericValue);
        System.out.println("Text part: " + textPart);


        NativeQuery query = NativeQuery.builder()
                .withQuery(boolQuery)
                .withSort(s -> s.score(sc -> sc.order(SortOrder.Desc)))
                .build();

        var hits = operations.search(query, ElasticsearchProduct.class);
        List<ElasticsearchProduct> results = hits.stream()
                .map(hit -> hit.getContent())
                .collect(Collectors.toList());

        // Step 4️⃣ - Apply manual numeric filter
        if (numericValue != null) {
            final double finalNumeric = numericValue;

            if (isUnder) {
                results = results.stream()
                        .filter(p -> p.getDiscountedPrice() != null && p.getDiscountedPrice() <= finalNumeric)
                        .collect(Collectors.toList());
            } else if (isAbove) {
                results = results.stream()
                        .filter(p -> p.getDiscountedPrice() != null && p.getDiscountedPrice() >= finalNumeric)
                        .collect(Collectors.toList());
            }
        }

        // Step 5️⃣ - Sort by price ascending
        results.sort(Comparator.comparingDouble(ElasticsearchProduct::getDiscountedPrice));

        return results;
    }

    private Double parseDoubleSafe(String val) {
        try {
            return Double.parseDouble(val.replaceAll("[^0-9.]", ""));
        } catch (Exception e) {
            return null;
        }
    }

    // ✅ Reindex all
    public void reindexAll(List<ElasticsearchProduct> products) {
        repository.deleteAll();
        repository.saveAll(products);
    }

    // // ✅ Find by ID
    // public Optional<ElasticsearchProduct> findById(Long id) {
    //     return repository.findById(id);
    // }
}
