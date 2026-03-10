import { lazy } from "react";

export const LoginPage = lazy(() =>
  import("../../../pages/auth/login/LoginPage.tsx").then((module) => ({
    default: module.LoginPage,
  })),
);
export const RegisterPage = lazy(() =>
  import("../../../pages/auth/register/RegisterPage.tsx").then((module) => ({
    default: module.RegisterPage,
  })),
);

export const PatientLayout = lazy(() =>
  import("../../../widgets/layouts/patient/PatientLayout.tsx").then(
    (module) => ({
      default: module.PatientLayout,
    }),
  ),
);
export const DoctorLayout = lazy(() =>
  import("../../../widgets/layouts/doctor/DoctorLayout.tsx").then((module) => ({
    default: module.DoctorLayout,
  })),
);
export const AdminLayout = lazy(() =>
  import("../../../widgets/layouts/admin/AdminLayout.tsx").then((module) => ({
    default: module.AdminLayout,
  })),
);

export const PatientDashboardPage = lazy(() =>
  import("../../../pages/patient/dashboard/PatientDashboardPage.tsx").then(
    (module) => ({
      default: module.PatientDashboardPage,
    }),
  ),
);
export const DoctorDashboardPage = lazy(() =>
  import("../../../pages/doctor/dashboard/DoctorDashboardPage.tsx").then(
    (module) => ({
      default: module.DoctorDashboardPage,
    }),
  ),
);
export const AdminDashboardPage = lazy(() =>
  import("../../../pages/admin/dashboard/AdminDashboardPage.tsx").then(
    (module) => ({
      default: module.AdminDashboardPage,
    }),
  ),
);

export const Terms = lazy(() =>
  import("../../../pages/Terms/Terms.tsx").then((module) => ({
    default: module.Terms,
  })),
);

export const Conditions = lazy(() =>
  import("../../../pages/Conditions/Conditions.tsx").then((module) => ({
    default: module.Conditions,
  })),
);
