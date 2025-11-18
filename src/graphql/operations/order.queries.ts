import { gql } from "@apollo/client/core";

/**
 * Query to fetch orders
 */
export const ORDERS_QUERY = gql`
  query Orders($vendorId: ID, $customerId: ID, $status: OrderStatus, $limit: Int, $offset: Int) {
    orders(vendorId: $vendorId, customerId: $customerId, status: $status, limit: $limit, offset: $offset) {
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
 * Query to fetch a single order by ID
 */
export const ORDER_QUERY = gql`
  query Order($id: ID!) {
    order(id: $id) {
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
 * Query to fetch current user's orders
 */
export const MY_ORDERS_QUERY = gql`
  query MyOrders($status: OrderStatus, $limit: Int, $offset: Int) {
    myOrders(status: $status, limit: $limit, offset: $offset) {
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

