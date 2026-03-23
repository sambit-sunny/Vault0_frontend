import { Navigate } from "react-router-dom";
import { useIsAdmin } from "./useIsAdmin";
import { useAuth0 } from "@auth0/auth0-react";
import type { JSX } from "react";

export default function AdminRoute({ children }: { children: JSX.Element }) {
  const { isLoading } = useAuth0();
  const isAdmin = useIsAdmin();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
