import { gql } from "@apollo/client/core";

/**
 * Query to fetch current authenticated user
 */
export const ME_QUERY = gql`
  query Me {
    me {
      id
      name
      email
      role
      avatar
    }
  }
`;

