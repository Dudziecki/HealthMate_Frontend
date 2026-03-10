import { useAuth } from "../useAuth.ts";
import { Navigate, Outlet } from "react-router-dom";
import type { Role } from "../../../../entities/user/model/types.ts";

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
