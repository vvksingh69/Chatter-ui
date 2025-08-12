import { JSX } from 'react';
import { useGetMe } from '../../hooks/useGetMe';
// import { useLocation } from 'react-router-dom';
import excludedRoutes from '../../constants/excluded-routes';

interface GuardProps {
  children: JSX.Element;
}

const Guard = ({ children }: GuardProps) => {
  const { data: user } = useGetMe();
  console.log(user);
  //Cannot be used here , because Guard is not a route.
  //   const location = useLocation();
  //   console.log('location', location);

  return (
    <>
      {excludedRoutes.includes(window.location.pathname)
        ? children
        : user && children}
    </>
  );
};

export default Guard;
