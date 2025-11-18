import { gql } from "@apollo/client/core";

/**
 * Query to fetch featured products
 */
export const FEATURED_PRODUCTS_QUERY = gql`
  query FeaturedProducts($limit: Int) {
    products(limit: $limit, featured: true) {
      id
      name
      description
      price
      originalPrice
      currency
      images
      stock
      sizes
      colors {
        name
        value
      }
      badge
      rating
      reviewCount
      isFeatured
      category {
        id
        name
        slug
      }
      vendor {
        id
        name
      }
    }
  }
`;

/**
 * Query to fetch products with filters
 */
export const PRODUCTS_QUERY = gql`
  query Products($limit: Int, $offset: Int, $categoryId: ID, $featured: Boolean, $search: String, $vendorId: ID) {
    products(limit: $limit, offset: $offset, categoryId: $categoryId, featured: $featured, search: $search, vendorId: $vendorId) {
      id
      name
      description
      price
      originalPrice
      currency
      images
      stock
      sizes
      colors {
        name
        value
      }
      badge
      rating
      reviewCount
      isFeatured
      category {
        id
        name
        slug
      }
      vendor {
        id
        name
      }
      createdAt
    }
  }
`;

/**
 * Query to fetch a single product by ID
 */
export const PRODUCT_QUERY = gql`
  query Product($id: ID!) {
    product(id: $id) {
      id
      name
      description
      price
      originalPrice
      currency
      images
      stock
      sku
      sizes
      colors {
        name
        value
      }
      badge
      rating
      reviewCount
      features
      isFeatured
      category {
        id
        name
        slug
      }
      vendor {
        id
        name
        email
      }
      createdAt
      updatedAt
    }
  }
`;

/**
 * Query to fetch related products
 */
export const RELATED_PRODUCTS_QUERY = gql`
  query RelatedProducts($productId: ID!, $limit: Int) {
    relatedProducts(productId: $productId, limit: $limit) {
      id
      name
      description
      price
      originalPrice
      currency
      images
      stock
      sizes
      colors {
        name
        value
      }
      badge
      rating
      reviewCount
      isFeatured
      category {
        id
        name
        slug
      }
      vendor {
        id
        name
      }
    }
  }
`;

