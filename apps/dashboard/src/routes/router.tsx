import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';

import { DashboardPage, ErrorPage, LoginPage, RegisterPage } from '../pages';
import { useApiErrorToast } from '../services/api/errors';
import { paths } from './paths';

const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
    children: [
      { path: paths.login, element: <LoginPage /> },
      { path: paths.register, element: <RegisterPage /> },
      { path: paths.dashboard, element: <DashboardPage /> },
      { path: '*', element: <Navigate to={paths.login} replace /> },
    ],
  },
]);

export function AppRoutes() {
  useApiErrorToast();

  return <RouterProvider router={router} />;
}
