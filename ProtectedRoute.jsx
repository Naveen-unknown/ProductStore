import { Navigate } from "react-router-dom";

export default function ProtectedRoute({
  user,
  role,
  children,
}) {

  if (!user) {
    return <Navigate to="/" />;
  }

  if (user.role !== role) {
    return <Navigate to="/products" />;
  }

  return children;
}