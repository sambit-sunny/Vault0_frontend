// src/auth/ProtectedRoute.tsx
import { Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import type { JSX } from "react";

export default function ProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <p>Loading...</p>;

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return children;
}
