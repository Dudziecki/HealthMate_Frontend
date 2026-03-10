import { createBrowserRouter } from "react-router-dom";

import App from "../../../App.tsx";
import { PageNotFound } from "../../../pages/PageNotFound/PageNotFound.tsx";
import { withSuspense } from "../../../shared/lib/withSuspense.tsx";
import { RequireAuth } from "../../../features/auth/model/lib/RequireAuth.tsx";
import {
  AdminDashboardPage,
  AdminLayout,
  Conditions,
  DoctorDashboardPage,
  DoctorLayout,
  LoginPage,
  PatientDashboardPage,
  PatientLayout,
  RegisterPage,
  Terms,
} from "./lazyPages.ts";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: withSuspense(<App />),
    errorElement: withSuspense(<PageNotFound />),
    children: [
      { path: "auth/login", element: withSuspense(<LoginPage />) },
      { path: "auth/register", element: withSuspense(<RegisterPage />) },
      { path: "auth/register/terms", element: withSuspense(<Terms />) },
      {
        path: "auth/register/conditions",
        element: withSuspense(<Conditions />),
      },
      {
        element: <RequireAuth allowedRoles={["patient"]} />,
        children: [
          {
            path: "patient",
            element: withSuspense(<PatientLayout />),
            children: [
              { index: true, element: withSuspense(<PatientDashboardPage />) },
            ],
          },
        ],
      },
      {
        element: <RequireAuth allowedRoles={["doctor"]} />,
        children: [
          {
            path: "doctor",
            element: withSuspense(<DoctorLayout />),
            children: [
              { index: true, element: withSuspense(<DoctorDashboardPage />) },
            ],
          },
        ],
      },
      {
        element: <RequireAuth allowedRoles={["admin"]} />,
        children: [
          {
            path: "admin",
            element: withSuspense(<AdminLayout />),
            children: [
              { index: true, element: withSuspense(<AdminDashboardPage />) },
            ],
          },
        ],
      },
      { path: "*", element: withSuspense(<PageNotFound />) },
    ],
  },
]);
