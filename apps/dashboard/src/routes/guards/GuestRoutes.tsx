import { useQuery } from '@tanstack/react-query';
import { Navigate, Outlet } from 'react-router';

import { currentUserQuery } from '../../services';
import { paths } from '../paths';

export function GuestRoutes() {
  const { data: currentUser, isFetched } = useQuery(currentUserQuery);

  if (!isFetched) return null;

  return currentUser ? <Navigate to={paths.dashboard} replace /> : <Outlet />;
}
