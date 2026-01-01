import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../../utils/auth";

export default function AdminLayout({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
}
