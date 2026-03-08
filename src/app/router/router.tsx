import { lazy, Suspense, type ReactNode } from "react";
import { Navigate, Outlet, createBrowserRouter } from "react-router-dom";

import App from "../../App.tsx";
import type { Role } from "../../features/auth/model/authSlice";
import { useAuth } from "../../features/auth/model/useAuth";
import { PageNotFound } from "../../pages/PageNotFound/PageNotFound.tsx";

type RequireAuthProps = {
  allowedRoles: Role[];
};

export const RequireAuth = ({ allowedRoles }: RequireAuthProps) => {
  const { isAuthenticated, role, isLoading } = useAuth();

  if (isLoading) return <div>Загрузка</div>;
  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;
  if (!role || !allowedRoles.includes(role)) return <Navigate to="/" replace />;

  return <Outlet />;
};

const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<div>��������</div>}>{node}</Suspense>
);

const LandingPage = lazy(() =>
  import("../../pages/public/landing/LandingPage").then((module) => ({
    default: module.LandingPage,
  })),
);
const LoginPage = lazy(() =>
  import("../../pages/auth/login/LoginPage").then((module) => ({
    default: module.LoginPage,
  })),
);
const RegisterPage = lazy(() =>
  import("../../pages/auth/register/RegisterPage").then((module) => ({
    default: module.RegisterPage,
  })),
);

const PatientLayout = lazy(() =>
  import("../../widgets/layouts/patient/PatientLayout").then((module) => ({
    default: module.PatientLayout,
  })),
);
const DoctorLayout = lazy(() =>
  import("../../widgets/layouts/doctor/DoctorLayout").then((module) => ({
    default: module.DoctorLayout,
  })),
);
const AdminLayout = lazy(() =>
  import("../../widgets/layouts/admin/AdminLayout").then((module) => ({
    default: module.AdminLayout,
  })),
);

const PatientDashboardPage = lazy(() =>
  import("../../pages/patient/dashboard/PatientDashboardPage").then(
    (module) => ({
      default: module.PatientDashboardPage,
    }),
  ),
);
const DoctorDashboardPage = lazy(() =>
  import("../../pages/doctor/dashboard/DoctorDashboardPage").then((module) => ({
    default: module.DoctorDashboardPage,
  })),
);
const AdminDashboardPage = lazy(() =>
  import("../../pages/admin/dashboard/AdminDashboardPage").then((module) => ({
    default: module.AdminDashboardPage,
  })),
);

const Terms = lazy(() =>
  import("../../pages/Terms/Terms").then((module) => ({
    default: module.Terms,
  })),
);

const Conditions = lazy(() =>
  import("../../pages/Conditions/Conditions").then((module) => ({
    default: module.Conditions,
  })),
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: withSuspense(<App />),
    errorElement: withSuspense(<PageNotFound />),
    children: [
      { index: true, element: withSuspense(<LandingPage />) },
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
