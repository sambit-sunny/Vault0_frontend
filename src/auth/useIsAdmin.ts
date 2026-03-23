import { useAuth0 } from "@auth0/auth0-react";

const ROLE_CLAIM = "https://vault0.app/roles";

export function useIsAdmin(): boolean {
  const { user, isAuthenticated } = useAuth0();

  if (!isAuthenticated || !user) {
    return false;
  }

  const roles = user[ROLE_CLAIM] as string[] | undefined;

  return roles?.includes("admin") ?? false;
}