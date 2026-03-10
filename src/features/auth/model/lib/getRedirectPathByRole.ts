import { resolveRole } from "./resolveRole.ts";

export const getRedirectPathByRole = (roles: string[] | undefined) => {
  const role = resolveRole(roles);

  if (role === "admin") return "/admin";
  if (role === "doctor") return "/doctor";
  if (role === "patient") return "/patient";

  return "/";
};
