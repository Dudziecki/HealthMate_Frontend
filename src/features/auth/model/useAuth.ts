import { ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from "./authSlice";
import { resolveRole } from "./resolveRole";
import { useAppSelector } from "../../../shared/hooks/useAppSelector";

export const useAuth = () => {
  const { user } = useAppSelector((state) => state.auth);

  const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
  const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);

  const isAuthenticated = Boolean(accessToken && refreshToken);
  const role = resolveRole(user?.roles);

  return {
    isAuthenticated,
    user,
    role,
    isLoading: false,
  };
};
