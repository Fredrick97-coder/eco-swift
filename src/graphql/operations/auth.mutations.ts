import { gql } from "@apollo/client/core";

/**
 * Mutation to register a new user
 */
export const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        name
        email
        role
        avatar
      }
    }
  }
`;

/**
 * Mutation to login a user
 */
export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        name
        email
        role
        avatar
      }
    }
  }
`;

