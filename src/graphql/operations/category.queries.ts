import { gql } from "@apollo/client/core";

/**
 * Query to fetch all categories
 */
export const CATEGORIES_QUERY = gql`
  query Categories {
    categories {
      id
      name
      slug
      description
    }
  }
`;

/**
 * Query to fetch a category by ID
 */
export const CATEGORY_QUERY = gql`
  query Category($id: ID!) {
    category(id: $id) {
      id
      name
      slug
      description
      products {
        id
        name
      }
    }
  }
`;

/**
 * Query to fetch a category by slug
 */
export const CATEGORY_BY_SLUG_QUERY = gql`
  query CategoryBySlug($slug: String!) {
    categoryBySlug(slug: $slug) {
      id
      name
      slug
      description
      products {
        id
        name
      }
    }
  }
`;

