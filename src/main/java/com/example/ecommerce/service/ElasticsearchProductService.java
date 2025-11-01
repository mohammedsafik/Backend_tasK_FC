// // package com.example.ecommerce.service;

// // import com.example.ecommerce.model.ElasticsearchProduct;
// // import com.example.ecommerce.repository.ElasticsearchProductRepository;
// // import co.elastic.clients.elasticsearch._types.SortOrder;
// // import co.elastic.clients.elasticsearch._types.query_dsl.Operator;
// // import co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders;
// // import co.elastic.clients.json.JsonData;
// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.data.elasticsearch.client.elc.NativeQuery;
// // import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
// // import org.springframework.data.elasticsearch.core.SearchHits;
// // import org.springframework.stereotype.Service;

// // import java.util.List;
// // import java.util.Optional;

// // @Service
// // public class ElasticsearchProductService {

// //     @Autowired
// //     private ElasticsearchProductRepository repository;

// //     @Autowired
// //     private ElasticsearchOperations operations;

// //     // ✅ Basic save
// //     public ElasticsearchProduct save(ElasticsearchProduct product) {
// //         return repository.save(product);
// //     }

// //     // ✅ Simple search (fallback)
// //     public List<ElasticsearchProduct> searchByName(String keyword) {
// //         return repository.searchByName(keyword);
// //     }

// //    public List<ElasticsearchProduct> advancedSearch(String keyword) {
// //     if (keyword == null || keyword.isBlank()) return List.of();

// //     String lowerKeyword = keyword.toLowerCase().trim();

// //     // 🧮 Extract numeric limits
// //     Double upperLimit = extractUpperLimit(lowerKeyword);
// //     Double lowerLimit = extractLowerLimit(lowerKeyword);

// //     // 🧹 Clean out price-related words & numbers for text part
// //      String cleanedKeyword = lowerKeyword
// //             .replaceAll("\\b(under|below|above|over|than|less|more|price|rs|rupees)\\b", "")
// //             .replaceAll("[0-9]", "")
// //             .trim();

// //     if (cleanedKeyword.isBlank()) cleanedKeyword = lowerKeyword;

// //     String[] words = cleanedKeyword.split("\\s+");

// //     var boolQuery = QueryBuilders.bool(b -> {
// //         // ✅ Text must match all words (AND logic)
// //         for (String word : words) {
// //             if (!word.isBlank()) {
// //                 b.must(m -> m.match(mm -> mm
// //                         .field("name")
// //                         .query(word)
// //                         .fuzziness("AUTO")
// //                 ));
// //             }
// //         }

// //         // ✅ Optional description relevance
// //         b.should(s -> s.match(m -> m
// //                 .field("description")
// //                 .query(cleanedKeyword)
// //                 .fuzziness("AUTO")
// //                 .boost(0.5f)
// //         ));

// //         // 💰 Apply numeric filters correctly
// //         if (upperLimit != null) {
// //             b.filter(f -> f.range(r -> r
// //                     .field("discountedPrice")
// //                     .lte(JsonData.of(upperLimit))
// //             ));
// //         }

// //         if (lowerLimit != null) {
// //             b.filter(f -> f.range(r -> r
// //                     .field("discountedPrice")
// //                     .gte(JsonData.of(lowerLimit))
// //             ));
// //         }

// //         return b;
// //     });

// //     NativeQuery query = NativeQuery.builder()
// //             .withQuery(boolQuery)
// //             .withSort(s -> s.score(sc -> sc.order(SortOrder.Desc)))
// //             .withSort(s -> s.field(f -> f
// //                     .field("discountedPrice")
// //                     .order(SortOrder.Asc)))
// //             .build();

// //     SearchHits<ElasticsearchProduct> hits =
// //             operations.search(query, ElasticsearchProduct.class);

// //     return hits.stream()
// //             .map(hit -> hit.getContent())
// //             .toList();
// // }

// //     // ✅ Helpers
// //     private Double extractUpperLimit(String keyword) {
// //         keyword = keyword.toLowerCase();
// //         if (keyword.contains("under") || keyword.contains("below")) {
// //             String number = keyword.replaceAll("[^0-9]", "");
// //             if (!number.isEmpty()) return Double.parseDouble(number);
// //         }
// //         return null;
// //     }

// //     private Double extractLowerLimit(String keyword) {
// //         keyword = keyword.toLowerCase();
// //         if (keyword.contains("above") || keyword.contains("over")) {
// //             String number = keyword.replaceAll("[^0-9]", "");
// //             if (!number.isEmpty()) return Double.parseDouble(number);
// //         }
// //         return null;
// //     }

// //     // ✅ Reindex all
// //     public void reindexAll(List<ElasticsearchProduct> products) {
// //         repository.deleteAll();
// //         repository.saveAll(products);
// //     }

// //     // ✅ Find by ID
// //     public Optional<ElasticsearchProduct> findById(Long id) {
// //         return repository.findById(id);
// //     }
// // }

// package com.example.ecommerce.service;

// import com.example.ecommerce.model.ElasticsearchProduct;
// import com.example.ecommerce.repository.ElasticsearchProductRepository;
// import co.elastic.clients.elasticsearch._types.SortOrder;
// import co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders;
// import co.elastic.clients.json.JsonData;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.data.elasticsearch.client.elc.NativeQuery;
// import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
// import org.springframework.data.elasticsearch.core.SearchHits;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class ElasticsearchProductService {

//     @Autowired
//     private ElasticsearchProductRepository repository;

//     @Autowired
//     private ElasticsearchOperations operations;

//     // ✅ Save or update
//     public ElasticsearchProduct save(ElasticsearchProduct product) {
//         return repository.save(product);
//     }

//     // ✅ Basic name search
//     public List<ElasticsearchProduct> searchByName(String keyword) {
//         return repository.searchByName(keyword);
//     }

//     // ✅ Advanced search with keyword + price filters
//     public List<ElasticsearchProduct> advancedSearch(String keyword) {
//         if (keyword == null || keyword.isBlank()) return List.of();

//         final String lowerKeyword = keyword.toLowerCase().trim();

//         // Extract numeric limits
//         Double upperLimit = extractUpperLimit(lowerKeyword);
//         Double lowerLimit = extractLowerLimit(lowerKeyword);

//         // Clean keyword of numeric and price-related words
//         final String cleanedKeyword = lowerKeyword
//                 .replaceAll("\\b(under|below|above|over|than|less|more|price|rs|rupees)\\b", "")
//                 .replaceAll("[0-9]", "")
//                 .trim();

//         // Ensure fallback
//         final String effectiveKeyword = cleanedKeyword.isBlank() ? lowerKeyword : cleanedKeyword;

//         String[] words = effectiveKeyword.split("\\s+");

//         var boolQuery = QueryBuilders.bool(b -> {
//             // ✅ Text match: require all words to appear
//             for (String word : words) {
//                 if (!word.isBlank()) {
//                     b.must(m -> m.match(mm -> mm
//                             .field("name")
//                             .query(word)
//                             .fuzziness(words.length > 1 ? "AUTO" : null)
//                     ));
//                 }
//             }

//             // ✅ Description boost
//             b.should(s -> s.match(m -> m
//                     .field("description")
//                     .query(effectiveKeyword)
//                     .fuzziness("AUTO")
//                     .boost(0.5f)
//             ));

//             // 💰 Apply numeric filters for price
//             if (upperLimit != null) {
//                 b.filter(f -> f.range(r -> r
//                         .field("discountedPrice")
//                         .lte(JsonData.of(upperLimit))
//                 ));
//             }

//             if (lowerLimit != null) {
//                 b.filter(f -> f.range(r -> r
//                         .field("discountedPrice")
//                         .gte(JsonData.of(lowerLimit))
//                 ));
//             }

//             return b;
//         });

//         NativeQuery query = NativeQuery.builder()
//                 .withQuery(boolQuery)
//                 .withSort(s -> s.score(sc -> sc.order(SortOrder.Desc)))
//                 .withSort(s -> s.field(f -> f
//                         .field("discountedPrice")
//                         .order(SortOrder.Asc)))
//                 .build();

//         SearchHits<ElasticsearchProduct> hits =
//                 operations.search(query, ElasticsearchProduct.class);

//         return hits.stream()
//                 .map(hit -> hit.getContent())
//                 .toList();
//     }

//     // ✅ Extract "under/below" number
//     private Double extractUpperLimit(String keyword) {
//         keyword = keyword.toLowerCase();
//         if (keyword.contains("under") || keyword.contains("below") || keyword.contains("less than")) {
//             String number = keyword.replaceAll("[^0-9]", "");
//             if (!number.isEmpty()) {
//                 try {
//                     return Double.parseDouble(number);
//                 } catch (NumberFormatException e) {
//                     return null;
//                 }
//             }
//         }
//         return null;
//     }

//     // ✅ Extract "above/over" number
//     private Double extractLowerLimit(String keyword) {
//         keyword = keyword.toLowerCase();
//         if (keyword.contains("above") || keyword.contains("over") || keyword.contains("more than")) {
//             String number = keyword.replaceAll("[^0-9]", "");
//             if (!number.isEmpty()) {
//                 try {
//                     return Double.parseDouble(number);
//                 } catch (NumberFormatException e) {
//                     return null;
//                 }
//             }
//         }
//         return null;
//     }

//     // ✅ Reindex all
//     public void reindexAll(List<ElasticsearchProduct> products) {
//         repository.deleteAll();
//         repository.saveAll(products);
//     }

//     // ✅ Find by ID
//     public Optional<ElasticsearchProduct> findById(Long id) {
//         return repository.findById(id);
//     }


// }



// package com.example.ecommerce.service;

// import com.example.ecommerce.model.ElasticsearchProduct;
// import com.example.ecommerce.repository.ElasticsearchProductRepository;
// import co.elastic.clients.elasticsearch._types.SortOrder;
// import co.elastic.clients.elasticsearch._types.query_dsl.QueryBuilders;
// import co.elastic.clients.json.JsonData;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.data.elasticsearch.client.elc.NativeQuery;
// import org.springframework.data.elasticsearch.core.ElasticsearchOperations;
// import org.springframework.data.elasticsearch.core.SearchHits;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;
// import java.util.regex.Matcher;
// import java.util.regex.Pattern;

// @Service
// public class ElasticsearchProductService {

//     @Autowired
//     private ElasticsearchProductRepository repository;

//     @Autowired
//     private ElasticsearchOperations operations;

//     // ✅ Save or update
//     public ElasticsearchProduct save(ElasticsearchProduct product) {
//         return repository.save(product);
//     }

//     // ✅ Basic name search
//     public List<ElasticsearchProduct> searchByName(String keyword) {
//         return repository.searchByName(keyword);
//     }

//     // ✅ Advanced search with keyword + price filters
//     public List<ElasticsearchProduct> advancedSearch(String keyword) {
//         if (keyword == null || keyword.isBlank()) return List.of();

//         final String lowerKeyword = keyword.toLowerCase().trim();

//         // ✅ Extract numeric limits properly
//         Double upperLimit = extractUpperLimit(lowerKeyword);
//         Double lowerLimit = extractLowerLimit(lowerKeyword);

//         // ✅ Clean price-related terms and numbers for text search
//         final String cleanedKeyword = lowerKeyword
//                 .replaceAll("\\b(under|below|above|over|than|less|more|price|rs|rupees)\\b", "")
//                 .replaceAll("[0-9.,₹]", "")
//                 .trim();

//         // ✅ Fallback
//         final String effectiveKeyword = cleanedKeyword.isBlank() ? lowerKeyword : cleanedKeyword;

//         String[] words = effectiveKeyword.split("\\s+");

//         var boolQuery = QueryBuilders.bool(b -> {
//             // ✅ Require all words to match (AND logic)
//             for (String word : words) {
//                 if (!word.isBlank()) {
//                     b.must(m -> m.match(mm -> mm
//                             .field("name")
//                             .query(word)
//                             .fuzziness(words.length > 1 ? "AUTO" : null)
//                     ));
//                 }
//             }

//             // ✅ Description relevance
//             b.should(s -> s.match(m -> m
//                     .field("description")
//                     .query(effectiveKeyword)
//                     .fuzziness("AUTO")
//                     .boost(0.5f)
//             ));

//             // ✅ Apply numeric filters
//             if (upperLimit != null) {
//                 b.filter(f -> f.range(r -> r
//                         .field("discountedPrice")
//                         .lte(JsonData.of(upperLimit))
//                 ));
//             }
//             if (lowerLimit != null) {
//                 b.filter(f -> f.range(r -> r
//                         .field("discountedPrice")
//                         .gte(JsonData.of(lowerLimit))
//                 ));
//             }

//             return b;
//         });

//         NativeQuery query = NativeQuery.builder()
//                 .withQuery(boolQuery)
//                 .withSort(s -> s.score(sc -> sc.order(SortOrder.Desc)))
//                 .withSort(s -> s.field(f -> f
//                         .field("discountedPrice")
//                         .order(SortOrder.Asc)))
//                 .build();

//         SearchHits<ElasticsearchProduct> hits =
//                 operations.search(query, ElasticsearchProduct.class);

//         return hits.stream()
//                 .map(hit -> hit.getContent())
//                 .toList();
//     }

//     // ✅ Extract "under/below/less than" numeric value
//     private Double extractUpperLimit(String keyword) {
//         Pattern pattern = Pattern.compile("(under|below|less than)\\s*([0-9.,]+)");
//         Matcher matcher = pattern.matcher(keyword);
//         if (matcher.find()) {
//             try {
//                 return Double.parseDouble(matcher.group(2).replaceAll("[^0-9.]", ""));
//             } catch (NumberFormatException e) {
//                 return null;
//             }
//         }
//         return null;
//     }

//     // ✅ Extract "above/over/more than" numeric value
//     private Double extractLowerLimit(String keyword) {
//         Pattern pattern = Pattern.compile("(above|over|more than)\\s*([0-9.,]+)");
//         Matcher matcher = pattern.matcher(keyword);
//         if (matcher.find()) {
//             try {
//                 return Double.parseDouble(matcher.group(2).replaceAll("[^0-9.]", ""));
//             } catch (NumberFormatException e) {
//                 return null;
//             }
//         }
//         return null;
//     }

//     // ✅ Reindex all
//     public void reindexAll(List<ElasticsearchProduct> products) {
//         repository.deleteAll();
//         repository.saveAll(products);
//     }

//     // ✅ Find by ID
//     public Optional<ElasticsearchProduct> findById(Long id) {
//         return repository.findById(id);
//     }
// }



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

    // ✅ Final Boss - Smart search with price awareness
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
                .should(s -> s.match(m -> m.field("description").query(textPart).fuzziness("AUTO").boost(1.0f)))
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

    // ✅ Find by ID
    public Optional<ElasticsearchProduct> findById(Long id) {
        return repository.findById(id);
    }
}
