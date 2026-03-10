import { resolveRole } from "./lib/resolveRole.ts";
import { useAppSelector } from "../../../shared/hooks/useAppSelector";
import { SESSION_KEYS } from "../../../shared/constants/storage.ts";
import { authStateSelector } from "./authSlice.ts";

export const useAuth = () => {
  const { user } = useAppSelector(authStateSelector);

  const accessToken = localStorage.getItem(SESSION_KEYS.ACCESS_TOKEN);
  const refreshToken = localStorage.getItem(SESSION_KEYS.REFRESH_TOKEN);

  const isAuthenticated = Boolean(accessToken && refreshToken);
  const role = resolveRole(user?.roles);

  return {
    isAuthenticated,
    user,
    role,
    isLoading: false,
  };
};
