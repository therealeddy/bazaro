import { useSuspenseQuery } from '@tanstack/react-query';
import { Navigate, Outlet } from 'react-router';

import { currentUserQuery } from '../../services';
import { paths } from '../paths';

export function PrivateRoutes() {
  const { data: currentUser } = useSuspenseQuery(currentUserQuery);

  return currentUser ? <Outlet /> : <Navigate to={paths.login} replace />;
}
