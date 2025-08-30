import { JSX } from 'react';
import { useGetMe } from '../../hooks/useGetMe';
// import { useLocation } from 'react-router-dom';
import excludedRoutes from '../../constants/excluded-routes';
import { useEffect } from 'react';
import { authenticatedVar } from '../../constants/authenticated';

interface GuardProps {
  children: JSX.Element;
}

const Guard = ({ children }: GuardProps) => {
  const { data: user } = useGetMe();
  console.log(user);
  //Cannot be used here , because Guard is not a route.
  //   const location = useLocation();
  //   console.log('location', location);

  useEffect(() => {
    if (user) {
      authenticatedVar(true);
    }
  }, [user]);

  return (
    <>
      {excludedRoutes.includes(window.location.pathname)
        ? children
        : user && children}
    </>
  );
};

export default Guard;
