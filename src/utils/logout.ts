import router from '../components/Routes';
import client from '../constants/apollo-client';
import { authenticatedVar } from '../constants/authenticated';

export const onLogout = () => {
  authenticatedVar(false);
  router.navigate('/login');

  //reset store - resets the store by clearing the cookies and everything
  //but it also actively refetches any query created by the mounted component.
  //and as the error is returned asynchronously , (resetStore returns a promise) - the try catch block is not able to handle it.
  //therefore , we need to use .catch() to handle the promise.
  //also , we cannot wrap the entire function with async - therefore , we cannot use await here as well.
  client.resetStore().catch((resetError) => {});
};
