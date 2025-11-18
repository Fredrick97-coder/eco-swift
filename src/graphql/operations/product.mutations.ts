import { gql } from "@apollo/client/core";

/**
 * Mutation to create a new product
 */
export const CREATE_PRODUCT_MUTATION = gql`
  mutation CreateProduct($input: ProductInput!) {
    createProduct(input: $input) {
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
      features
      isFeatured
      category {
        id
        name
      }
      vendor {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`;

/**
 * Mutation to update an existing product
 */
export const UPDATE_PRODUCT_MUTATION = gql`
  mutation UpdateProduct($id: ID!, $input: ProductUpdateInput!) {
    updateProduct(id: $id, input: $input) {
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
      features
      isFeatured
      category {
        id
        name
      }
      vendor {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`;

/**
 * Mutation to delete a product
 */
export const DELETE_PRODUCT_MUTATION = gql`
  mutation DeleteProduct($id: ID!) {
    deleteProduct(id: $id)
  }
`;

