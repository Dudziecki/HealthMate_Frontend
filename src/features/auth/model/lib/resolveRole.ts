import type { Role } from "../../../../entities/user/model/types.ts";

const hasRole = (roles: string[], role: Role) => {
  const lowerRole = role.toLowerCase();

  return roles.some((item) => {
    const normalized = item.toLowerCase();
    return normalized === lowerRole || normalized === `role_${lowerRole}`;
  });
};

export const resolveRole = (roles: string[] | undefined): Role | null => {
  if (!roles || roles.length === 0) {
    return null;
  }

  if (hasRole(roles, "admin")) return "admin";
  if (hasRole(roles, "doctor")) return "doctor";
  if (hasRole(roles, "patient")) return "patient";

  return null;
};
