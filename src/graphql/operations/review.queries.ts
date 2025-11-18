import { gql } from "@apollo/client/core";

/**
 * Query to fetch reviews
 */
export const REVIEWS_QUERY = gql`
  query Reviews($productId: ID, $userId: ID, $limit: Int, $offset: Int) {
    reviews(productId: $productId, userId: $userId, limit: $limit, offset: $offset) {
      id
      product {
        id
        name
      }
      user {
        id
        name
        email
      }
      order {
        id
        orderNumber
      }
      rating
      comment
      createdAt
      updatedAt
    }
  }
`;

/**
 * Query to fetch a single review by ID
 */
export const REVIEW_QUERY = gql`
  query Review($id: ID!) {
    review(id: $id) {
      id
      product {
        id
        name
      }
      user {
        id
        name
        email
      }
      order {
        id
        orderNumber
      }
      rating
      comment
      createdAt
      updatedAt
    }
  }
`;

