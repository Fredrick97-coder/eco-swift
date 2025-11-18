import { gql } from "@apollo/client/core";

/**
 * Subscription for product created events
 */
export const PRODUCT_CREATED_SUBSCRIPTION = gql`
  subscription ProductCreated {
    productCreated {
      id
      name
      description
      price
      originalPrice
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
 * Subscription for product updated events
 */
export const PRODUCT_UPDATED_SUBSCRIPTION = gql`
  subscription ProductUpdated {
    productUpdated {
      id
      name
      description
      price
      originalPrice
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
      updatedAt
    }
  }
`;

/**
 * Subscription for product deleted events
 */
export const PRODUCT_DELETED_SUBSCRIPTION = gql`
  subscription ProductDeleted {
    productDeleted {
      id
      name
      deletedAt
    }
  }
`;

