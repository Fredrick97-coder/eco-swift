import { gql } from "@apollo/client/core";

/**
 * Mutation to create a new review
 */
export const CREATE_REVIEW_MUTATION = gql`
  mutation CreateReview($input: CreateReviewInput!) {
    createReview(input: $input) {
      id
      product {
        id
        name
        rating
        reviewCount
      }
      user {
        id
        name
      }
      order {
        id
        orderNumber
      }
      rating
      comment
      createdAt
    }
  }
`;

/**
 * Mutation to update an existing review
 */
export const UPDATE_REVIEW_MUTATION = gql`
  mutation UpdateReview($id: ID!, $rating: Int, $comment: String) {
    updateReview(id: $id, rating: $rating, comment: $comment) {
      id
      rating
      comment
      updatedAt
    }
  }
`;

/**
 * Mutation to delete a review
 */
export const DELETE_REVIEW_MUTATION = gql`
  mutation DeleteReview($id: ID!) {
    deleteReview(id: $id)
  }
`;

