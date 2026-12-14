import { useSuspenseQuery } from '@tanstack/react-query';
import { Navigate, Outlet } from 'react-router';

import { currentUserQuery } from '../../services';
import { paths } from '../paths';

export function GuestRoutes() {
  const { data: currentUser } = useSuspenseQuery(currentUserQuery);

  return currentUser ? <Navigate to={paths.dashboard} replace /> : <Outlet />;
}
