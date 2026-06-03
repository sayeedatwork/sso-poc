import { useMemo } from "react";
import { useAuth0 } from "@auth0/auth0-react";

export const rolePermissions = {
  admin: ["VIEW_DASHBOARD", "VIEW_ADMIN", "MANAGE_USERS"],
  manager: ["VIEW_DASHBOARD", "VIEW_REPORTS"],
  customer: ["VIEW_DASHBOARD"],
};

const claimKey = "https://rbac-app.com/roles";

function extractRoles(user) {
  if (!user) return [];
  const claim = user[claimKey];
  if (Array.isArray(claim) && claim.length > 0) {
    return claim.map(String).map((role) => role.toLowerCase());
  }
  if (user.role) {
    return [String(user.role).toLowerCase()];
  }
  return [];
}

function mockRoleFallback(user) {
  if (user?.email?.endsWith("@admin.example.com")) return "admin";
  if (user?.email?.endsWith("@manager.example.com")) return "manager";
  return "customer";
}

export function hasPermission(role, permission) {
  return rolePermissions[role]?.includes(permission) || false;
}

export function usePermissions() {
  const { user } = useAuth0();

  return useMemo(() => {
    const roles = extractRoles(user);
    const role = roles[0] || mockRoleFallback(user);
    const permissions = rolePermissions[role] || [];

    return {
      role,
      permissions,
      canViewDashboard: hasPermission(role, "VIEW_DASHBOARD"),
      canViewAdmin: hasPermission(role, "VIEW_ADMIN"),
      canManageUsers: hasPermission(role, "MANAGE_USERS"),
    };
  }, [user]);
}
