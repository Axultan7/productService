package com.axt.productservice.domain;

import com.axt.productservice.api.ProductCreateRequest;
import com.axt.productservice.api.ProductUpdateRequest;
import com.axt.productservice.domain.db.ProductEntity;

public interface ProductService {
    ProductEntity create(ProductCreateRequest createRequest);
    ProductEntity update(Long id, ProductUpdateRequest updateRequest);
    ProductEntity getById(Long id);
    void delete(Long id);
}
