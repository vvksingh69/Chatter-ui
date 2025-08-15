import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';
import { API_URL } from './urls';
import { onError } from '@apollo/client/link/error';
import excludedRoutes from './excluded-routes';
import router from '../components/Routes';

const logoutLink = onError((error) => {
  if (
    error.graphQLErrors?.length &&
    (error.graphQLErrors[0].extensions?.originalError as any).statusCode === 401
  ) {
    try {
      if (!excludedRoutes.includes(window.location.pathname)) {
        router.navigate('/login');

        //reset store - resets the store by clearing the cookies and everything
        //but it also actively refetches any query created by the mounted component.
        //and as the error is returned asynchronously , (resetStore returns a promise) - the try catch block is not able to handle it.
        //therefore , we need to use .catch() to handle the promise.
        //also , we cannot wrap the entire function with async - therefore , we cannot use await here as well.
        client.resetStore().catch((resetError) => {});
      }
    } catch (error) {
      console.log(error);
    }
  }
});

const httpLink = new HttpLink({ uri: `${API_URL}/graphql` });

const client = new ApolloClient({
  cache: new InMemoryCache(),
  link: logoutLink.concat(httpLink),
});

export default client;
