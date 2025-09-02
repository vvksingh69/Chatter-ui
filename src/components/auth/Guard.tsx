import { JSX } from 'react';
import { useGetMe } from '../../hooks/useGetMe';
// import { useLocation } from 'react-router-dom';
import excludedRoutes from '../../constants/excluded-routes';
import { useEffect } from 'react';
import { authenticatedVar } from '../../constants/authenticated';
import { snackVar } from '../../constants/snack';
import { UNKNOWN_ERROR_SNACK_MESSAGE } from '../../constants/errors';

interface GuardProps {
  children: JSX.Element;
}

const Guard = ({ children }: GuardProps) => {
  const { data: user, error } = useGetMe();
  console.log(user);
  //Cannot be used here , because Guard is not a route.
  //   const location = useLocation();
  //   console.log('location', location);

  useEffect(() => {
    if (user) {
      authenticatedVar(true);
    }
  }, [user]);

  useEffect(() => {
    if (error?.networkError) {
      snackVar(UNKNOWN_ERROR_SNACK_MESSAGE);
    }
  }, [error]);

  return (
    <>
      {excludedRoutes.includes(window.location.pathname)
        ? children
        : user && children}
    </>
  );
};

export default Guard;
