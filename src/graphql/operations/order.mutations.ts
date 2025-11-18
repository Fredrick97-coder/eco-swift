import { gql } from "@apollo/client/core";

/**
 * Mutation to create a new order
 */
export const CREATE_ORDER_MUTATION = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      orderNumber
      customer {
        id
        name
        email
      }
      items {
        id
        product {
          id
          name
          price
          images
          colors {
            name
            value
          }
          vendor {
            id
            name
          }
        }
        quantity
        price
        size
        color
      }
      total
      status
      shippingAddress {
        street
        city
        state
        zipCode
        country
      }
      createdAt
      updatedAt
    }
  }
`;

/**
 * Mutation to update order status
 */
export const UPDATE_ORDER_STATUS_MUTATION = gql`
  mutation UpdateOrderStatus($id: ID!, $status: OrderStatus!) {
    updateOrderStatus(id: $id, status: $status) {
      id
      orderNumber
      status
      updatedAt
    }
  }
`;

