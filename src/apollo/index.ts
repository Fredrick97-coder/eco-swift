import { ApolloClient, InMemoryCache, createHttpLink, from, split } from '@apollo/client/core';
import { setContext } from '@apollo/client/link/context';
import { getMainDefinition } from '@apollo/client/utilities';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';
import { decryptObject } from '@/utils/encryption';

const httpLink = createHttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URI || 'http://localhost:4000/graphql',
  // uri:  'http://localhost:4000/graphql',

});

interface AuthData {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    avatar?: string;
  };
  token: string;
}

// Auth link to add token to headers
const authLink = setContext((_, { headers }) => {
  // Get and decrypt the authentication token from localStorage if it exists
  let token: string | null = null;
  
  try {
    const saved = localStorage.getItem('auth');
    if (saved) {
      const data = decryptObject<AuthData>(saved);
      token = data?.token || null;
    }
  } catch (error) {
    // If decryption fails, clear corrupted data
    localStorage.removeItem('auth');
  }

  // Return the headers to the context so httpLink can read them
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '',
    },
  };
});

// WebSocket link for subscriptions
const getWsClient = () => {
  let token: string | null = null;
  
  try {
    const saved = localStorage.getItem('auth');
    if (saved) {
      const data = decryptObject<AuthData>(saved);
      token = data.token;
    }
  } catch (error) {
    // Silently fail if decryption fails
  }

  const wsUri = import.meta.env.VITE_GRAPHQL_WS_URI || 
    (import.meta.env.VITE_GRAPHQL_URI || 'http://localhost:4000/graphql')
      .replace('http://', 'ws://')
      .replace('https://', 'wss://');

  return createClient({
    url: wsUri,
    connectionParams: () => ({
      authorization: token ? `Bearer ${token}` : '',
    }),
    // Handle connection failures gracefully (e.g., on Vercel where WebSockets aren't supported)
    on: {
      error: (error) => {
        console.warn('WebSocket connection error (subscriptions may not be available):', error);
        // Don't throw - allow the app to continue without subscriptions
      },
      closed: () => {
        console.warn('WebSocket connection closed (subscriptions unavailable)');
      },
    },
    // Retry connection with exponential backoff, but limit retries
    shouldRetry: () => true,
    retryAttempts: 3,
    retryWait: async (retries: number) => {
      // Exponential backoff: wait 1s, 2s, 4s
      await new Promise(resolve => setTimeout(resolve, Math.min(1000 * Math.pow(2, retries), 4000)));
    },
  });
};

const wsLink = new GraphQLWsLink(getWsClient());

// Split link: use WebSocket for subscriptions, HTTP for queries and mutations
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsLink,
  from([authLink, httpLink])
);

export const apolloClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
    query: {
      fetchPolicy: 'cache-first',
    },
  },
});

