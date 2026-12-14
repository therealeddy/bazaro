import { createBrowserRouter, Navigate } from 'react-router';

import { DashboardPage, ErrorPage, LoginPage, RegisterPage } from '../pages';
import { paths } from './paths';

export const router = createBrowserRouter([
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
