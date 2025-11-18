import { gql } from "@apollo/client/core";

/**
 * Query to search products
 */
export const SEARCH_PRODUCTS_QUERY = gql`
  query SearchProducts($search: String!, $limit: Int) {
    products(search: $search, limit: $limit) {
      id
      name
      description
      price
      originalPrice
      images
      category {
        id
        name
        slug
      }
      vendor {
        id
        name
      }
      stock
      badge
      rating
      reviewCount
      isFeatured
    }
  }
`;

