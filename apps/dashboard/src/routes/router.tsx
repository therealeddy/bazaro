import { Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from 'react-router';

import { LoggedLayout } from '../layouts';
import {
  AccountPage,
  DashboardPage,
  ErrorPage,
  LoadingPage,
  LoginPage,
  PreferencesPage,
  RegisterPage,
} from '../pages';
import { useApiErrorToast } from '../services/api/errors';
import { GuestRoutes, PrivateRoutes } from './guards';
import { paths } from './paths';

const router = createBrowserRouter([
  {
    element: (
      <Suspense fallback={<LoadingPage />}>
        <Outlet />
      </Suspense>
    ),
    errorElement: <ErrorPage />,
    children: [
      {
        element: <GuestRoutes />,
        children: [
          { path: paths.login, element: <LoginPage /> },
          { path: paths.register, element: <RegisterPage /> },
        ],
      },
      {
        element: <PrivateRoutes />,
        children: [
          {
            element: <LoggedLayout />,
            children: [
              { path: paths.dashboard, element: <DashboardPage /> },
              { path: paths.account, element: <AccountPage /> },
              { path: paths.preferences, element: <PreferencesPage /> },
            ],
          },
        ],
      },
      { path: '*', element: <Navigate to={paths.login} replace /> },
    ],
  },
]);

export function AppRoutes() {
  useApiErrorToast();

  return <RouterProvider router={router} />;
}
