package com.example.ecommerce.repository;

import com.example.ecommerce.model.ElasticsearchProduct;
import org.springframework.data.elasticsearch.annotations.Query;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ElasticsearchProductRepository extends ElasticsearchRepository<ElasticsearchProduct, Long> {

    @Query("{\"match\": {\"name\": {\"query\": \"?0\", \"fuzziness\": \"AUTO\"}}}")
    List<ElasticsearchProduct> searchByName(String keyword);
}
